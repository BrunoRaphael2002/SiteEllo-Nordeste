import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(currentDir, "../..");
const toolsDir = path.join(rootDir, "tmp", "pdf-tools", "node_modules");
const puppeteerPath = path.join(process.env.LOCALAPPDATA, "Temp", "codex-puppeteer-core", "node_modules", "puppeteer-core");
const loadPackage = (name, fallbackPath) => {
  try {
    return require(name);
  } catch {
    return require(fallbackPath);
  }
};
const qrcode = loadPackage("qrcode", path.join(toolsDir, "qrcode"));
const puppeteer = loadPackage("puppeteer-core", puppeteerPath);
const chromePath = path.join(process.env.PROGRAMFILES, "Google", "Chrome", "Application", "chrome.exe");

const assetsDir = path.join(rootDir, "materiais-graficos", "assets");
const outputDir = path.join(rootDir, "output", "pdf");
const trackedUrl = "https://www.ellonordeste.com.br/?utm_source=livreto&utm_medium=impresso&utm_campaign=condominios";

await fs.mkdir(assetsDir, { recursive: true });
await fs.mkdir(outputDir, { recursive: true });

await qrcode.toFile(path.join(assetsDir, "qr-site.png"), trackedUrl, {
  type: "png",
  width: 1200,
  margin: 4,
  errorCorrectionLevel: "H",
  color: { dark: "#04142f", light: "#ffffff" },
});

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ["--allow-file-access-from-files", "--disable-web-security", "--no-sandbox"],
});

async function createPdf({ htmlFile, outputFile, expectedPages, width, height }) {
  const page = await browser.newPage();
  await page.setViewport({ width: 900, height: 1200, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(currentDir, htmlFile)).href, { waitUntil: "networkidle0" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.complete ? Promise.resolve() : new Promise((resolve, reject) => {
      image.addEventListener("load", resolve, { once: true });
      image.addEventListener("error", reject, { once: true });
    })));
  });
  const pageCount = await page.$$eval(".page, .gift-page", (elements) => elements.length);
  if (pageCount !== expectedPages) {
    throw new Error(`${htmlFile}: esperado ${expectedPages} páginas, encontrado ${pageCount}`);
  }
  await page.emulateMediaType("print");
  await page.pdf({
    path: path.join(outputDir, outputFile),
    printBackground: true,
    preferCSSPageSize: true,
    width,
    height,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    displayHeaderFooter: false,
    tagged: true,
    outline: true,
  });
  await page.close();
  return pageCount;
}

try {
  const bookletPages = await createPdf({
    htmlFile: "booklet.html",
    outputFile: "ello-nordeste-livreto-a5.pdf",
    expectedPages: 8,
    width: "154mm",
    height: "216mm",
  });
  const giftPages = await createPdf({
    htmlFile: "gift.html",
    outputFile: "ello-nordeste-brinde-checklist-a6.pdf",
    expectedPages: 2,
    width: "111mm",
    height: "154mm",
  });
  console.log(`PDFs gerados: livreto ${bookletPages} páginas; brinde ${giftPages} páginas.`);
  console.log(`QR Code: ${trackedUrl}`);
} finally {
  await browser.close();
}
