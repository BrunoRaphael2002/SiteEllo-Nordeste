import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(currentDir, "../..");
const toolsDir = path.join(rootDir, "tmp", "pdf-tools", "node_modules");
const importPackage = async (name, fallbackPath) => {
  try {
    return await import(name);
  } catch {
    return await import(pathToFileURL(fallbackPath).href);
  }
};
const pdfjs = await importPackage("pdfjs-dist/legacy/build/pdf.mjs", path.join(toolsDir, "pdfjs-dist", "legacy", "build", "pdf.mjs"));
const canvasModule = await importPackage("@napi-rs/canvas", path.join(toolsDir, "@napi-rs", "canvas", "index.js"));
const { createCanvas, loadImage } = canvasModule;

class CanvasFactory {
  create(width, height) {
    const canvas = createCanvas(width, height);
    return { canvas, context: canvas.getContext("2d") };
  }

  reset(target, width, height) {
    target.canvas.width = width;
    target.canvas.height = height;
  }

  destroy(target) {
    target.canvas.width = 0;
    target.canvas.height = 0;
    target.canvas = null;
    target.context = null;
  }
}

async function renderPdf(pdfPath, outputDir, prefix) {
  await fs.mkdir(outputDir, { recursive: true });
  const data = new Uint8Array(await fs.readFile(pdfPath));
  const document = await pdfjs.getDocument({ data, useSystemFonts: false, disableFontFace: true }).promise;
  const renderedFiles = [];
  const textCounts = [];
  const canvasFactory = new CanvasFactory();

  for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
    const page = await document.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    const context = canvas.getContext("2d");
    await page.render({ canvasContext: context, viewport, canvasFactory }).promise;
    const filename = path.join(outputDir, `${prefix}-${String(pageNumber).padStart(2, "0")}.png`);
    await fs.writeFile(filename, await canvas.encode("png"));
    renderedFiles.push(filename);
    const text = await page.getTextContent();
    textCounts.push(text.items.reduce((total, item) => total + (item.str?.length || 0), 0));
  }

  const columns = renderedFiles.length > 4 ? 4 : renderedFiles.length;
  const rows = Math.ceil(renderedFiles.length / columns);
  const thumbWidth = 320;
  const gap = 18;
  const images = await Promise.all(renderedFiles.map((filename) => loadImage(filename)));
  const thumbHeight = Math.round(thumbWidth * (images[0].height / images[0].width));
  const sheet = createCanvas(columns * thumbWidth + (columns + 1) * gap, rows * thumbHeight + (rows + 1) * gap);
  const sheetContext = sheet.getContext("2d");
  sheetContext.fillStyle = "#cbd2dc";
  sheetContext.fillRect(0, 0, sheet.width, sheet.height);
  images.forEach((image, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = gap + column * (thumbWidth + gap);
    const y = gap + row * (thumbHeight + gap);
    sheetContext.drawImage(image, x, y, thumbWidth, thumbHeight);
  });
  const contactSheet = path.join(outputDir, `${prefix}-contato.png`);
  await fs.writeFile(contactSheet, await sheet.encode("png"));
  if (typeof document.cleanup === "function") {
    await document.cleanup();
  }
  console.log(`${path.basename(pdfPath)}: ${renderedFiles.length} páginas, textos ${textCounts.join(", ")}`);
  return { renderedFiles, contactSheet };
}

const pdfDir = path.join(rootDir, "output", "pdf");
const renderDir = path.join(rootDir, "tmp", "pdfs", "rendered");
const targets = [
  [path.join(pdfDir, "ello-nordeste-livreto-a5.pdf"), path.join(renderDir, "livreto"), "livreto"],
  [path.join(pdfDir, "ello-nordeste-brinde-checklist-a6.pdf"), path.join(renderDir, "brinde"), "brinde"],
];

for (const [pdfPath, outputDir, prefix] of targets) {
  await renderPdf(pdfPath, outputDir, prefix);
}

if (process.argv.includes("--show-paths")) {
  console.log(renderDir);
}
