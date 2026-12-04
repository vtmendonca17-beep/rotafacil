# RotaFácil

Otimizador de rotas de entrega para São Carlos – SP. Roda no navegador do celular e pode ser instalado na tela inicial.

- Localiza os endereços dentro do próprio app (mapa das ruas de São Carlos embutido), sem depender de internet.
- Monta a rota mais curta pelas ruas (considera mão única), divide em regiões A, B, C… e agrupa por rua e por casa.
- Calcula km, gasolina e quanto vai receber por dia, quinzena e mês.
- Aprende com cada dia: posição exata das casas pelo GPS ao marcar "Entregue", tempo por parada e a ordem que você faz.

Todos os dados de entregas e ganhos ficam salvos só no celular de quem usa.

## Créditos

- Mapa, ruas e números de casas: © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright), licença ODbL (`sc-ruas.js`, `sc-numeros.js`).
- Rotas e distâncias: [OSRM](https://project-osrm.org/).
- Busca de endereços: Nominatim, Photon e ViaCEP.
- Mapa interativo: [Leaflet](https://leafletjs.com/) 1.9.4 (incluído em `vendor/`, licença BSD-2).
- Leitura de PDF: [pdf.js](https://mozilla.github.io/pdf.js/) 4.10.38 da Mozilla (incluído em `vendor/`, licença Apache-2.0, texto em `vendor/pdfjs-LICENSE.txt`).
