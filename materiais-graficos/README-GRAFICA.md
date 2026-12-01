# Materiais impressos - Ello Nordeste

## Arquivos finais

- `output/pdf/ello-nordeste-livreto-a5.pdf`: livreto institucional com 8 páginas.
- `output/pdf/ello-nordeste-brinde-checklist-a6.pdf`: cartão-checklist frente e verso.

## Especificação para a gráfica

### Livreto

- Formato final: A5 vertical, 148 x 210 mm.
- Arquivo com sangria: 154 x 216 mm.
- Sangria: 3 mm em todos os lados.
- Miolo: 8 páginas em sequência; a gráfica deve fazer a imposição para grampo canoa.
- Sugestão de papel: couchê fosco 170 g/m².
- Acabamento: 2 grampos canoa e dobra central.
- Impressão sugerida: colorida, frente e verso.

### Brinde

- Formato final: A6 vertical, 105 x 148 mm.
- Arquivo com sangria: 111 x 154 mm.
- Sangria: 3 mm em todos os lados.
- Impressão: frente e verso.
- Sugestão de papel: couchê fosco 300 g/m².
- Acabamento recomendado: laminação fosca; alternativa de maior lembrança, aplicar manta magnética no verso.

## Observações

- O QR Code leva ao site com parâmetros de campanha para identificar acessos vindos do material impresso.
- As páginas estão em ordem de leitura, não em ordem de imposição.
- Solicitar prova digital e uma prova física antes da tiragem completa.
- Confirmar com a gráfica o perfil de cor. O PDF está preparado em RGB de alta qualidade e pode ser convertido pela gráfica ao perfil CMYK do equipamento.
- Não redimensionar para “ajustar à página”; usar o tamanho original do PDF.

## Regeneração

Com Node.js e Google Chrome instalados:

```powershell
npm.cmd install --prefix materiais-graficos
npm.cmd run generate --prefix materiais-graficos
npm.cmd run render --prefix materiais-graficos
```
