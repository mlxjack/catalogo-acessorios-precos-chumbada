// Catálogo de Acessórios V2 - Chumbada Oficial
// Base de dados gerada dinamicamente com informações de produtos e variações

window.CONFIG = {
  "whatsappNumber": "5511941900602",
  "showPrices": true,
  "whatsappMessageTemplate": "Olá! Tenho interesse no produto: {productName}\nCategoria: {category}\nTamanho/Variação: {variation}\nCor: {color}\nCatalogo: V2"
};

// Mapeamento de indicadores visuais por foto (canto inferior esquerdo da imagem).
// Chave externa = slug do produto; chave interna = nome do arquivo da imagem (sem caminho).
// Ver assets/js/app.js (buildIndicatorSVG) para o desenho dos símbolos.
window.PRODUCT_INDICATORS = {
  "chicotes-montados-3-unidades": {
    "fundo-capa.webp":           { tipo: "Fundo",     medida: "1,30m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "capa-beira_p.jpg":          { tipo: "Beira",     medida: "1m",    linha: "incolor",  pontas: "stopper", componente: "engate" },
    "meia-agua-capa.webp":       { tipo: "Meia Água", medida: "1,15m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "fundo-capa-180.webp":       { tipo: "Fundo",     medida: "1,80m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "chicote-finesse-capa.webp": { tipo: "Finesse",   medida: "0,85m", linha: "incolor",  pontas: "nó",       componente: "engate" },
    "modelo-13.png": { tipo: "Beira",     medida: "1m",    linha: "vermelha", pontas: "stopper", componente: "engate" },
    "modelo-14.png": { tipo: "Beira",     medida: "1m",    linha: "incolor",  pontas: "stopper", componente: "engate" },
    "modelo-09.png": { tipo: "Meia Água", medida: "1,15m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "modelo-10.png": { tipo: "Meia Água", medida: "1,15m", linha: "incolor",  pontas: "stopper", componente: "engate" },
    "modelo-11.png": { tipo: "Meia Água", medida: "1,15m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "modelo-12.png": { tipo: "Meia Água", medida: "1,15m", linha: "incolor",  pontas: "stopper", componente: "engate" },
    "modelo-01.png": { tipo: "Fundo", medida: "1,30m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "modelo-02.png": { tipo: "Fundo", medida: "1,30m", linha: "incolor",  pontas: "stopper", componente: "engate" },
    "modelo-03.png": { tipo: "Fundo", medida: "1,30m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "modelo-04.png": { tipo: "Fundo", medida: "1,30m", linha: "incolor",  pontas: "stopper", componente: "engate" },
    "modelo-17.png": { tipo: "Fundo", medida: "1,30m", linha: "incolor",  pontas: "nó", componente: "miçanga" },
    "modelo-18.png": { tipo: "Fundo", medida: "1,30m", linha: "incolor",  pontas: "nó", componente: "miçanga" },
    "modelo-05.png": { tipo: "Fundo", medida: "1,80m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "modelo-06.png": { tipo: "Fundo", medida: "1,80m", linha: "incolor",  pontas: "stopper", componente: "engate" },
    "modelo-07.png": { tipo: "Fundo", medida: "1,80m", linha: "vermelha", pontas: "stopper", componente: "engate" },
    "modelo-08.png": { tipo: "Fundo", medida: "1,80m", linha: "incolor",  pontas: "stopper", componente: "engate" },
    "modelo-15.png": { tipo: "Fundo", medida: "1,80m", linha: "incolor",  pontas: "nó", componente: "miçanga" },
    "modelo-16.png": { tipo: "Fundo", medida: "1,80m", linha: "incolor",  pontas: "nó", componente: "miçanga" },
    "chicote-finesse.png": { tipo: "Finesse", medida: "0,85m", linha: "incolor", pontas: "nó", componente: "engate" }
  }
};

// Linha ECO: produtos com opção em plástico reaproveitado. Página dedicada em
// #/linha-eco. ecoVariant = nome exato do var/swatch a destacar no card do
// produto (null = todas as cores/variações desse produto já são Eco).
// ecoImg = foto específica da cor Eco pra usar no card (null = usa a capa
// padrão do produto, quando ela já é apropriada).
window.ECO_LINE = {
  intro: "Feita com plástico reaproveitado, sem abrir mão da qualidade Chumbada Oficial. Cada peça da Linha ECO nasce do aproveitamento de material que sairia como descarte na produção — menos desperdício, mais consciência, no mesmo padrão de resistência de sempre.",
  products: [
    { slug: "carretel-retangular", ecoVariant: "Preto Eco", ecoImg: "assets/img/shopify/carretel_retangular_preto.jpg" },
    { slug: "mini-secretaria", ecoVariant: "Preto Eco", ecoImg: "assets/img/shopify/mini_secretaria_preto_eco_2.png" },
    { slug: "secretaria-paredao", ecoVariant: "Preto Eco", ecoImg: "assets/img/shopify/secretaria_paredao_2.png" },
    { slug: "estilingue", ecoVariant: null, ecoImg: null },
    { slug: "porta-isca-e-chumbada", ecoVariant: "Preto Eco", ecoImg: "assets/img/shopify/photo_2024-12-03_06-46-18.jpg" },
    { slug: "suporte-para-molinetes", ecoVariant: "Preto Eco", ecoImg: "assets/img/shopify/suporte-para-molinetes-branco_ac7ae35b-75cc-423a-9bd6-e4f777e6529f.png" },
    { slug: "suporte-de-vara-de-parede", ecoVariant: "Branco Eco", ecoImg: "assets/img/shopify/suporte-de-vara-de-parede.png" },
    { slug: "adaptador-de-carretilha-kit-com-4", ecoVariant: "Branco Eco", ecoImg: "assets/img/shopify/suporte-para-carretilhas-02_045bc35a-4013-430e-9ec8-ea46e12db27b.png" }
  ]
};

// Produtos para pesca em pesqueiro (filtro "Pesqueiro" do catálogo). Lista por slug.
window.PESQUEIRO_SLUGS = [
  "secretaria-paredao",
  "mini-secretaria",
  "estilingue",
  "cobreno-p-m-e-g",
  "micro-snap-cobre-no-m",
  "snap-universal-cobreno-g",
  "suporte-horizontal-completo",
  "regua-cantoneira",
  "atrativo-comum",
  "atrativo-holografico",
  "mini-atrativo-comum",
  "mini-atrativo-holografico",
  "saca-anzol-de-competicao-inox",
  "stopper-oliva-p-m-g",
  "stopper-cilindrico-p-m-g",
  "micanga-de-vidro",
  "destorcedores",
  "destorcedor-triplo",
  "snap-single",
  "snap-double",
  "snap-gota",
  "snap-frances",
  "amarra-vara-velcro"
];

window.PRODUCTS = [
  {
    "id": 92,
    "slug": "pincho-jig-de-treino",
    "skuVariants": [
      {
        "opts": [
          "12g",
          "Laranja/Amarelo"
        ],
        "sku": "62091245",
        "price": 13.8
      },
      {
        "opts": [
          "12g",
          "Rosa/Vermelho"
        ],
        "sku": "62091246",
        "price": 13.8
      },
      {
        "opts": [
          "12g",
          "Verde/Amarelo"
        ],
        "sku": "62091247",
        "price": 13.8
      },
      {
        "opts": [
          "16g",
          "Laranja/Amarelo"
        ],
        "sku": "62091645",
        "price": 13.8
      },
      {
        "opts": [
          "16g",
          "Rosa/Vermelho"
        ],
        "sku": "62091646",
        "price": 13.8
      },
      {
        "opts": [
          "16g",
          "Verde/Amarelo"
        ],
        "sku": "62091647",
        "price": 13.8
      }
    ],
    "category": "Acessórios",
    "name": "Pincho Jig de Treino",
    "price": "R$ 13,80",
    "img": "assets/img/shopify/pincho-laranja-amarelo.jpg",
    "link": "https://chumbadas.com.br/products/pincho-jig-de-treino?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "12g",
        "R$ 13,80"
      ],
      [
        "16g",
        "R$ 13,80"
      ]
    ],
    "swatches": [
      [
        "Laranja/Amarelo",
        "linear-gradient(135deg,#f97316 50%,#facc15 50%)"
      ],
      [
        "Rosa/Vermelho",
        "linear-gradient(135deg,#ec4899 50%,#dc2626 50%)"
      ],
      [
        "Verde/Amarelo",
        "linear-gradient(135deg,#22c55e 50%,#facc15 50%)"
      ]
    ],
    "colorImages": {
      "Laranja/Amarelo": "assets/img/shopify/pincho-laranja-amarelo.jpg",
      "Rosa/Vermelho": "assets/img/shopify/pincho-rosa-vermelho.jpg",
      "Verde/Amarelo": "assets/img/shopify/pincho-verde-amarelo.jpg"
    },
    "description": "<p><b>PINCHO JIG DE TREINO — CHUMBADA OFICIAL</b></p><p>A precisão da próxima pescaria começa no treino de hoje.</p><p>O Pincho Jig de Treino foi desenvolvido para quem deseja aprimorar os arremessos e ganhar mais domínio do equipamento. Uma maneira prática de treinar a pontaria, controlar a distância e aperfeiçoar o momento de soltar a linha, mesmo fora da pescaria.</p><p>Com corpo de chumbo, olhal para fixação e saia de borracha, permite praticar sem utilizar uma isca com anzol. As cores vivas ajudam a visualizar o acessório durante o lançamento e identificar onde ele caiu.</p><p>Monte seus alvos, varie as distâncias e acompanhe sua evolução. Com a carretilha, aproveite também para praticar o controle do carretel com o polegar e conhecer melhor a regulagem dos freios.</p><p>Indicado tanto para quem está começando quanto para pescadores experientes que desejam refinar a técnica e tornar seus arremessos mais consistentes.</p><p>• Pesos disponíveis: 12 g e 16 g.<br>• Três cores predominantes: verde, laranja e rosa.<br>• Corpo de chumbo com olhal e saia de borracha.<br>• Sem anzol, desenvolvido para treinamento de arremesso.</p><p>Utilize um peso compatível com a capacidade de arremesso da sua vara e treine em uma área livre de pessoas e obstáculos.</p><p>Escolha o alvo. Repita o movimento. Aprimore sua precisão.</p><p>Chumbada Oficial — feito por pescador, para pescador.</p>",
    "images": [
      "assets/img/shopify/pincho-laranja-amarelo.jpg",
      "assets/img/shopify/pincho-laranja-amarelo-uso.jpg",
      "assets/img/shopify/pincho-rosa-vermelho.jpg",
      "assets/img/shopify/pincho-rosa-vermelho-uso.jpg",
      "assets/img/shopify/pincho-verde-amarelo.jpg",
      "assets/img/shopify/pincho-verde-amarelo-uso.jpg"
    ],
    "video": "",
    "specs": {
      "Pesos": "12 g e 16 g",
      "Cores": "Laranja/Amarelo, Rosa/Vermelho e Verde/Amarelo",
      "Composição": "Corpo de chumbo com olhal e saia de borracha",
      "Uso": "Treino de arremesso (sem anzol)"
    },
    "section": "Lançamentos"
  },
  {
    "id": 91,
    "slug": "tripe-para-secretaria",
    "notice": "Atenção: a Secretária NÃO acompanha o produto. Ela e os demais acessórios das fotos são vendidos separadamente.",
    "skuVariants": [{"opts": [], "sku": "WMRev2760"}],
    "category": "Acessórios",
    "name": "Tripé para Secretária",
    "price": "R$ 179,00",
    "img": "assets/img/shopify/tripe-secretaria-capa.jpg",
    "link": "https://chumbadas.com.br/products/tripe-para-secretaria?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>🎣 Mais praticidade e liberdade de movimento na sua pescaria!</p><p>O Tripé para Secretária da Chumbada Oficial facilita a montagem, o transporte e a mudança de posição dos seus equipamentos. Ideal para costões, pedras, plataformas e decks de pesca, onde não é possível fincar a cantoneira de alumínio.</p><p>A maré subiu ou baixou? Precisa mudar de lugar? Com a alça de pega, você movimenta o conjunto sem precisar desmontar a secretária. E, quando a pescaria é em dupla, ela pode ficar entre os dois pescadores, deixando os acessórios ao alcance de ambos!</p><p>Confira os detalhes que fazem a diferença:</p><p>✅ Altura regulável, com pernas extensíveis em estágios para ajustar conforme a necessidade.<br>✅ Nível integrado para auxiliar no nivelamento da secretária.<br>✅ Pés com ajuste para acomodar o tripé em terrenos irregulares.<br>✅ Estrutura que não enferruja, uma característica essencial para acompanhar suas pescarias.<br>✅ Recolhimento das pernas para ocupar menos espaço e facilitar o transporte.<br>✅ Bolsa personalizada para carregar o tripé com praticidade.<br>✅ Alça de pega para facilitar a movimentação do conjunto.<br>✅ Gancho de apoio para pendurar o <a href=\"#/produto/porta-isca-e-chumbada\">Porta Isca e Chumbada</a> da Chumbada Oficial, uma toalha e outros acessórios.</p><p>Da chegada ao ponto de pesca até a hora de ir embora, mais organização e facilidade para você aproveitar cada arremesso! 🌊🎣</p><p><b>Secretária e acessórios vendidos separadamente.</b></p><p>#ChumbadaOficial #TripéParaSecretária #PescaDePraia #PescaEmCostão #PescaEsportiva</p>",
    "images": [
      "assets/img/shopify/tripe-secretaria-capa.jpg",
      "assets/img/shopify/tripe-secretaria.jpg"
    ],
    "video": "assets/video/shopify/tripe-secretaria.mp4",
    "specs": {
      "Altura": "Regulável (pernas extensíveis em estágios)",
      "Nivelamento": "Nível integrado",
      "Material": "Estrutura que não enferruja",
      "Acompanha": "Bolsa personalizada para transporte",
      "Uso Recomendado": "Costões, pedras, plataformas e decks de pesca",
      "Observação": "Secretária e acessórios vendidos separadamente"
    },
    "section": "Lançamentos",
    "featured": true
  },
  {
    "id": 90,
    "slug": "estilingue",
    "skuVariants": [{"opts": ["Pacote com 10 Unidades", "Azul Eco"], "sku": "'702728010"}, {"opts": ["Pacote com 10 Unidades", "Branco Eco"], "sku": "'702731010"}, {"opts": ["Pacote com 10 Unidades", "Preto Eco"], "sku": "'702719010"}],
    "category": "Acessórios",
    "name": "Estilingue",
    "price": "R$ 190,00",
    "img": "assets/img/shopify/estilingue.png",
    "link": "https://chumbadas.com.br/products/estilingue?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Pacote com 10 Unidades",
        "R$ 190,00"
      ]
    ],
    "swatches": [
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Preto",
        "#1f2937"
      ]
    ],
    "description": "<p>O Estilingue Cevador é um acessório prático e muito eficiente, desenvolvido para facilitar a ceva durante a pescaria. Ideal para o uso com boia torpedo e outros sistemas finesse, ele elimina a necessidade de utilizar boia cevadeira.</p><p>Basta colocar a ração no estilingue, apontar para o local onde a boia e o anzol estão posicionados e arremessar. Assim, você consegue cevar o ponto aos poucos, com maior precisão, sem precisar recolher ou retirar a boia do lugar.</p><p>Mais praticidade, controle e eficiência para sua pescaria!</p><p>Disponível em três cores: Preto Eco, Azul Eco e Branco Eco.</p>",
    "images": [
      "assets/img/shopify/estilingue.png"
    ],
    "video": "",
    "specs": {
      "Conteúdo": "Pacote com 10 Unidades",
      "Cores Disponíveis": "Preto Eco, Azul Eco, Branco Eco",
      "Uso Recomendado": "Ceva com boia torpedo e sistemas finesse"
    },
    "section": "Lançamentos",
    "featured": true
  },
  {
    "id": 88,
    "slug": "secretaria-paredao",
    "skuVariants": [{"opts": ["Azul"], "sku": "Sec0428"}, {"opts": ["Branco"], "sku": "Sec0431"}, {"opts": ["Preto"], "sku": "Sec0419"}, {"opts": ["Preto Eco"], "sku": "Sec0414"}],
    "category": "Acessórios",
    "name": "Secretária Paredão",
    "price": "a partir de R$ 14,90",
    "img": "assets/img/shopify/suporte-paredao-uso-01.png",
    "link": "https://chumbadas.com.br/products/secretaria-paredao?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Azul",
        "R$ 23,00"
      ],
      [
        "Branco",
        "R$ 23,00"
      ],
      [
        "Preto",
        "R$ 23,00"
      ],
      [
        "Preto Eco",
        "R$ 14,90"
      ]
    ],
    "description": "<p>A nova Secretária Paredão foi desenvolvida para quem pesca em qualquer lugar. Muito mais do que uma secretária tradicional, ela pode ser utilizada em plataformas, decks, paredões, muretas e outros locais onde o apoio é feito pelo calão ou cantoneira de alumínio.</p><p>É compatível com o <a href=\"#/produto/suporte-de-vara-slim\">Suporte de Vara Slim</a> e o <a href=\"#/produto/suporte-de-vara-premium-completo\">Suporte de Vara Premium</a>, podendo ser fixada diretamente neles.</p><p>Seu grande diferencial está na alta resistência e no sistema de fixação inteligente, com dois canais para passagem de cordas ou elásticos e ganchos laterais que facilitam a amarração, proporcionando firmeza e segurança durante a pescaria.</p><p>Compacta, leve e fácil de transportar, conta com furos traseiros para diferentes formas de fixação, compartimentos para organizar iscas, faca, iscador, saca-anzol e outros acessórios, deixando tudo sempre ao alcance das mãos.</p><p>Além disso, possui um furo central, que permite sua utilização diretamente no Varal da Chumbada Oficial, ampliando ainda mais sua versatilidade e possibilitando diferentes configurações para a sua pescaria.</p><p>Disponível nas cores <b>Azul</b>, <b>Branco</b>, <b>Preto</b> e <b>Preto Eco</b>.</p><p>Mais praticidade, organização e eficiência para você focar no que realmente importa: pescar mais e melhor.</p><p>#ChumbadaOficial #MarcoChumbada #SecretariaParedao #PescaEsportiva #Fishing</p>",
    "images": [
      "assets/img/shopify/suporte-paredao-uso-01.png",
      "assets/img/shopify/suporte-paredao-uso-02.png",
      "assets/img/shopify/suporte-paredao-uso-03.png",
      "assets/img/shopify/suporte-paredao-uso-04.png",
      "assets/img/shopify/secretaria_paredao_4.png",
      "assets/img/shopify/secretaria_paredao_1.png",
      "assets/img/shopify/secretaria_paredao_2.png",
      "assets/img/shopify/secretaria_paredao_3.png"
    ],
    "videos": [
      "assets/video/shopify/secretaria-paredao-uso.mp4",
      "assets/video/shopify/secretaria-paredao-uso-02.mp4"
    ],
    "specs": {
      "Cores": "Azul, Branco, Preto e Preto Eco"
    },
    "section": "Lançamentos",
    "featured": true,
    "alwaysVisibleImages": [
      "assets/img/shopify/suporte-paredao-uso-01.png",
      "assets/img/shopify/suporte-paredao-uso-02.png",
      "assets/img/shopify/suporte-paredao-uso-03.png",
      "assets/img/shopify/suporte-paredao-uso-04.png"
    ],
    "variantImageMap": {
      "Azul": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/suporte_pared_o_azul.png?v=1792505216",
      "Branco": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/SuporteOrganizadorPlasticoBrancoemFundoPreto.png?v=1792505198",
      "Preto": "assets/img/shopify/secretaria_paredao_1.png",
      "Preto Eco": "assets/img/shopify/secretaria_paredao_4.png"
    }
  },
  {
    "id": 1,
    "slug": "linha-multi-verax-4x-300m",
    "skuVariants": [{"opts": ["12# (0,620mm) - 16kg"], "sku": "8001120620300"}, {"opts": ["10# (0,540mm) - 13kg"], "sku": "8001100540300"}, {"opts": ["9# (0,520mm) - 11kg"], "sku": "8001090520300"}, {"opts": ["8# (0,483mm) - 9kg"], "sku": "8001080483300"}, {"opts": ["6# (0,418mm) - 8kg"], "sku": "8001060418300"}, {"opts": ["5# (0,382mm) - 7,5kg"], "sku": "8001050382300"}, {"opts": ["4.5# (0,358mm) - 6kg"], "sku": "8001045358300"}, {"opts": ["3.5# (0,316mm) - 5,5kg"], "sku": "8001035316300"}, {"opts": ["3# (0,296mm) - 4,5kg"], "sku": "8001030296300"}, {"opts": ["2# (0,242mm) - 4kg"], "sku": "8001020242300"}, {"opts": ["1.5# (0,209mm) - 3,5kg"], "sku": "8001015209300"}, {"opts": ["1.2# (0,191mm) - 2,8kg"], "sku": "8001012191300"}, {"opts": ["1# (0,171mm) - 2,3kg"], "sku": "8001010171300"}, {"opts": ["0.5# (0,121mm) - 2kg"], "sku": "8001005121300"}],
    "section": "Lançamentos",
    "category": "Montagem",
    "name": "Linha Multi Verax 4X 300m",
    "price": "a partir de R$ 79,91",
    "img": "assets/img/shopify/pesca-12.jpg",
    "link": "https://chumbadas.com.br/products/linha-de-pesca?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "featured": true,
    "vars": [
      [
        "0.5# (0,121mm) - 2kg",
        "R$ 115,88"
      ],
      [
        "1# (0,171mm) - 2,3kg",
        "R$ 79,91"
      ],
      [
        "1.2# (0,191mm) - 2,8kg",
        "R$ 79,91"
      ],
      [
        "1.5# (0,209mm) - 3,5kg",
        "R$ 79,91"
      ],
      [
        "2# (0,242mm) - 4kg",
        "R$ 79,91"
      ],
      [
        "3# (0,296mm) - 4,5kg",
        "R$ 79,91"
      ],
      [
        "3.5# (0,316mm) - 5,5kg",
        "R$ 79,91"
      ],
      [
        "4.5# (0,358mm) - 6kg",
        "R$ 79,91"
      ],
      [
        "5# (0,382mm) - 7,5kg",
        "R$ 79,91"
      ],
      [
        "6# (0,418mm) - 8kg",
        "R$ 79,91"
      ],
      [
        "8# (0,483mm) - 9kg",
        "R$ 79,91"
      ],
      [
        "9# (0,520mm) - 11kg",
        "R$ 79,91"
      ],
      [
        "10# (0,540mm) - 13kg",
        "R$ 79,91"
      ],
      [
        "12# (0,620mm) - 16kg",
        "R$ 89,91"
      ]
    ],
    "variantImageMap": {
      "0.5# (0,121mm) - 2kg": "assets/img/shopify/linhaajing.jpg",
      "1# (0,171mm) - 2,3kg": "assets/img/shopify/1_7e7f6ca2-e9fa-4fd2-a353-bd87ca20f9f0.jpg",
      "1.2# (0,191mm) - 2,8kg": "assets/img/shopify/1_2.jpg",
      "1.5# (0,209mm) - 3,5kg": "assets/img/shopify/1_5.jpg",
      "2# (0,242mm) - 4kg": "assets/img/shopify/2_b6ee5156-7837-4a57-81f6-6099366220f0.jpg",
      "3# (0,296mm) - 4,5kg": "assets/img/shopify/3.jpg",
      "3.5# (0,316mm) - 5,5kg": "assets/img/shopify/3_5.jpg",
      "4.5# (0,358mm) - 6kg": "assets/img/shopify/4_5.jpg",
      "5# (0,382mm) - 7,5kg": "assets/img/shopify/5.jpg",
      "6# (0,418mm) - 8kg": "assets/img/shopify/6_745b4c8c-ff0f-4ba3-9ce3-1fd17fdc3882.jpg",
      "8# (0,483mm) - 9kg": "assets/img/shopify/8.jpg",
      "9# (0,520mm) - 11kg": "assets/img/shopify/9.jpg",
      "10# (0,540mm) - 13kg": "assets/img/shopify/10.jpg",
      "12# (0,620mm) - 16kg": "assets/img/shopify/12.jpg"
    },
    "description": "<p>Linha de Multifilamento 4X – 300 metros | Chumbada Oficial</p>\n<p>Chegou a linha que fala a verdade.<br>A Verax 4X 300 m da Chumbada Oficial não é só mais uma multifilamento — é um novo padrão no mercado.</p>\n<p>Desenvolvida com alta tecnologia e testada por mais de 1 ano em condições reais de pesca, essa linha entrega o que promete: resistência de verdade e especificações honestas.</p>\n<p>O grande diferencial está no nome Verax — do latim, verdade, sinceridade.<br>Enquanto muitas marcas “maquiam” diâmetro e resistência, a Chumbada Oficial fez o caminho mais difícil: mostrar a realidade.</p>\n<p>👉 Espessura real<br>👉 Capacidade de tração real<br>👉 Sem exagero, sem enganação</p>\n<p>Compare com qualquer outra linha do mercado.<br>Meça. Teste. Coloque lado a lado.<br>Você vai perceber: a Verax entrega exatamente o que está na embalagem.</p>\n<p>Além da transparência, você leva uma linha:<br>✔ 4 fios de alta resistência<br>✔ Excelente sensibilidade<br>✔ Ótima performance de arremesso<br>✔ Baixa memória<br>✔ Alta durabilidade</p>\n<p>Se você busca performance, pode até encontrar várias opções.<br>Mas se você busca performance com verdade, a escolha é uma só.</p>\n<p>Chumbada Oficial – aqui a pesca é levada a sério. 🎣</p>\n<p>#ChumbadaOficial #LinhaVerax #Multifilamento #PescaEsportiva #Ajing #Ultralight #PescaDePraia #PescaBrasil #FishingLife #GearDePesca #PesqueESolte</p>",
    "images": [
      "assets/img/shopify/pesca-12.jpg",
      "assets/img/shopify/pesca-11.jpg",
      "assets/img/shopify/pesca-59.jpg",
      "assets/img/shopify/pesca-62.jpg",
      "assets/img/shopify/1_7e7f6ca2-e9fa-4fd2-a353-bd87ca20f9f0.jpg",
      "assets/img/shopify/1_2.jpg",
      "assets/img/shopify/1_5.jpg",
      "assets/img/shopify/2_b6ee5156-7837-4a57-81f6-6099366220f0.jpg",
      "assets/img/shopify/3.jpg",
      "assets/img/shopify/3_5.jpg",
      "assets/img/shopify/4_5.jpg",
      "assets/img/shopify/5.jpg",
      "assets/img/shopify/6_745b4c8c-ff0f-4ba3-9ce3-1fd17fdc3882.jpg",
      "assets/img/shopify/8.jpg",
      "assets/img/shopify/9.jpg",
      "assets/img/shopify/10.jpg",
      "assets/img/shopify/12.jpg",
      "assets/img/shopify/linhaajing.jpg",
      "assets/img/shopify/costas_b4940be1-8a74-414c-9903-c3be25aa3daf.jpg"
    ],
    "video": "",
    "specs": {
      "Comprimento/Medida": "300 METROS",
      "Material": "Fibras de Polietileno (PE) trançadas",
      "Quantidade de Fios": "4 Fios (4X)",
      "Comprimento": "300 Metros",
      "Origem": "Importado"
    }
  },
  {
    "id": 64,
    "slug": "clip-vara-com-fita-dupla-face",
    "skuVariants": [{"opts": [], "sku": "WPA2786", "price": 4.45}],
    "category": "Suportes",
    "name": "Clip Vara (com fita dupla face)",
    "price": "R$ 4,45",
    "img": "assets/img/shopify/clip_vara.jpg",
    "link": "https://chumbadas.com.br/products/clip-vara?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p><span data-sheets-root=\"1\">O Clip Vara é um acessório de borracha versátil, compacto e muito prático, desenvolvido para apoiar varas de pesca com mais segurança e sem risco de danos.<br><br>Possui fita dupla face de alta resistência na parte traseira, permitindo a fixação em paredes, embarcações, bancadas ou outros locais estratégicos.<br><br>Por ser fabricado em borracha, o Clip Vara protege melhor o equipamento, evitando riscos e oferecendo um apoio firme para uma ou mais varas.<br><br>Existem diversas formas de utilização: pode ser usado individualmente para manter a vara apoiada no chão, ou em pares, fixados lateralmente, para deixar a vara na posição horizontal. Também é uma excelente opção para embarcações, auxiliando no apoio da vara durante a navegação.<br><br>Clip Vara Chumbada Oficial: praticidade, proteção e organização para suas varas de pesca.<br></span></p>",
    "images": [
      "assets/img/shopify/clip_vara.jpg"
    ],
    "video": "assets/video/shopify/65504d14f2124362b073af64022aad77.mov",
    "specs": {
      "Material": "Borracha flexível de alta qualidade",
      "Conteúdo": "1 Clip Vara e Fita Dupla Face 3M de alta aderência",
      "Fixação": "Adesiva (Paredes, barcos, caiaques, bancadas)",
      "Indicação": "Organização e apoio seguro para varas de pesca (evita riscos)"
    },
    "section": "Lançamentos"
  },
  {
    "id": 7,
    "slug": "kit-atrativo-conico-85mm-5-filetes-com-10-unidades",
    "skuVariants": [
      {
        "opts": [
          "Amarelo Neon"
        ],
        "sku": "AC01010510"
      },
      {
        "opts": [
          "Branco Pérola"
        ],
        "sku": "AC01310510"
      },
      {
        "opts": [
          "Laranja Neon"
        ],
        "sku": "AC01210510"
      },
      {
        "opts": [
          "Preto Brilhante"
        ],
        "sku": "AC01370510"
      },
      {
        "opts": [
          "Vermelho Holográfico"
        ],
        "sku": "AC01160510"
      },
      {
        "opts": [
          "Verde Neon"
        ],
        "sku": "AC01150510"
      }
    ],
    "category": "Atrativos",
    "name": "Kit Atrativo Cônico 85mm - 5 Filetes com 10 Unidades",
    "price": "R$ 13,50",
    "img": "assets/img/atrativo-conico/amarelo-neon.png",
    "link": "https://chumbadas.com.br/products/kit-atrativo-conico-85mm-5-filetes-com-10-unidades?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Amarelo Neon",
        "url(assets/img/atrativo-conico/amarelo-neon.png) center/cover"
      ],
      [
        "Branco Pérola",
        "url(assets/img/atrativo-conico/branco-perola.png) center/cover"
      ],
      [
        "Laranja Neon",
        "url(assets/img/atrativo-conico/laranja-neon.png) center/cover"
      ],
      [
        "Preto Brilhante",
        "url(assets/img/atrativo-conico/preto-brilhante.png) center/cover"
      ],
      [
        "Verde Neon",
        "url(assets/img/atrativo-conico/verde-neon.png) center/cover"
      ],
      [
        "Vermelho Holográfico",
        "url(assets/img/atrativo-conico/vermelho-holografico.png) center/cover"
      ]
    ],
    "description": "<p><span>Atrativo Cônico Chumbada Oficial<br><br>Chegou mais uma novidade para turbinar suas pescarias! O Atrativo Cônico Chumbada Oficial foi desenvolvido com um material de altíssima flutuabilidade (floating), sendo ideal para utilização próximo ao anzol, junto à isca natural.<br><br>Sua principal função é manter a isca mais suspensa e com um movimento muito mais natural, aproveitando a ação das ondas, correnteza e maré. Além disso, ajuda a evitar que o anzol fique escondido sob a areia, aumentando sua exposição e melhorando as chances de fisgada.<br><br>Disponível em diversas cores, o Atrativo Cônico permite inúmeras combinações para o pescador personalizar sua montagem. Você pode utilizar uma única peça, combinar duas ou mais cores, montar em sentidos opostos ou criar configurações exclusivas conforme a necessidade da pescaria.<br><br>Cada embalagem acompanha 5 filetes com 10 unidades cada, totalizando 50 atrativos por pacote, garantindo excelente rendimento e diversas possibilidades de montagem.<br><br>✔ Material extremamente floating<br>✔ Mantém a isca mais visível e atrativa<br>✔ Ajuda a evitar que o anzol fique encoberto pela areia<br>✔ Diversas cores disponíveis<br>✔ Inúmeras formas de montagem e utilização<br>✔ Embalagem com 50 unidades<br>Mais movimento, mais visibilidade e mais eficiência para suas montagens de praia, costão e pesca com iscas naturais! </span></p>",
    "images": [
      "assets/img/atrativo-conico/amarelo-neon.png",
      "assets/img/atrativo-conico/branco-perola.png",
      "assets/img/atrativo-conico/laranja-neon.png",
      "assets/img/atrativo-conico/preto-brilhante.png",
      "assets/img/atrativo-conico/verde-neon.png",
      "assets/img/atrativo-conico/vermelho-holografico.png"
    ],
    "video": "assets/video/shopify/82fd8fd632894355bfdecab483748277.mp4",
    "specs": {
      "Material": "EVA Floating de altíssima flutuabilidade",
      "Conteúdo": "5 filetes com 10 unidades cada (Total de 50 atrativos por pacote)",
      "Indicação": "Pesca de praia (surfcasting), costão e montagens com iscas naturais",
      "Função": "Elevar a isca da areia, aumentar o movimento natural e expor melhor o anzol"
    },
    "section": "Lançamentos",
    "variantImageMap": {
      "::Amarelo Neon": "assets/img/atrativo-conico/amarelo-neon.png",
      "::Branco Pérola": "assets/img/atrativo-conico/branco-perola.png",
      "::Laranja Neon": "assets/img/atrativo-conico/laranja-neon.png",
      "::Preto Brilhante": "assets/img/atrativo-conico/preto-brilhante.png",
      "::Verde Neon": "assets/img/atrativo-conico/verde-neon.png",
      "::Vermelho Holográfico": "assets/img/atrativo-conico/vermelho-holografico.png"
    }
  },
  {
    "id": 61,
    "slug": "mini-secretaria",
    "skuVariants": [
      {
        "opts": [
          "Azul"
        ],
        "sku": "MSec030800",
        "label": "Azul"
      },
      {
        "opts": [
          "Branco"
        ],
        "sku": "MSec030909",
        "label": "Branco"
      },
      {
        "opts": [
          "Preto"
        ],
        "sku": "MSec0319",
        "label": "Preto"
      },
      {
        "opts": [
          "Azul Eco"
        ],
        "sku": "MSec0309",
        "label": "Azul Eco"
      },
      {
        "opts": [
          "Preto Eco"
        ],
        "sku": "MSec0314",
        "label": "Preto Eco"
      },
      {
        "opts": [
          "Branco Eco"
        ],
        "sku": "MSec0342",
        "label": "Branco Eco"
      }
    ],
    "category": "Acessórios",
    "name": "Mini Secretária",
    "price": "a partir de R$ 3,90",
    "img": "assets/img/shopify/mini_secretaria.jpg",
    "link": "https://chumbadas.com.br/products/mini-secretaria?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Azul",
        "R$ 6,90"
      ],
      [
        "Branco",
        "R$ 6,90"
      ],
      [
        "Preto",
        "R$ 6,90"
      ],
      [
        "Azul Eco",
        "R$ 3,90"
      ],
      [
        "Preto Eco",
        "R$ 3,90"
      ],
      [
        "Branco Eco",
        "R$ 3,90"
      ]
    ],
    "description": "<p><b>Mini Secretária Chumbada Oficial </b><br><br>A Mini Secretária foi desenvolvida para facilitar a vida do pescador na hora da pescaria.<br><br>Compacta, prática e muito funcional, ela pode ser utilizada como uma bandeja de apoio para organizar os acessórios e trabalhar a isca com mais conforto e agilidade.<br><br>Pode ser usada em diferentes opções de encaixe:<br><br>Na cantoneira dos suportes de vara, na cantoneira Premium e Slim ou até mesmo em cano comum de esgoto de 2”.<br><br>Nela, o pescador pode apoiar e organizar itens como tesoura, saca-anzol, porta elastricot, iscador, iscas e outros acessórios essenciais durante a pescaria.<br><br>Além disso, conta com espaço próprio para apoiar e preparar a isca, deixando tudo à mão e tornando o momento da montagem muito mais prático.<br><br>Disponível nas cores <b>Azul</b>, <b>Branco</b>, <b>Preto</b>, <b>Azul Eco</b>, <b>Preto Eco</b> e <b>Branco Eco</b>.</p>",
    "images": [
      "assets/img/shopify/mini_secretaria.jpg",
      "assets/img/shopify/mini_secretaria_preto_eco_2.png",
      "assets/img/shopify/Mini_Secretaria_Azul.jpg",
      "assets/img/shopify/mini-secretaria_branca.png",
      "assets/img/shopify/mini-secretaria.png",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini_secretaria.jpg?v=1781624501",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini_secretaria_preto_eco_2.png?v=1782219420",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/Mini_Secretaria_Azul.jpg?v=1782215723",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini-secretaria_branca.png?v=1782150309",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini-secretaria.png?v=1782150309",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini_secretaria_azul_eco.jpg?v=1790191042",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini_secretaria_branco_eco_75e8bd18-fd25-457f-9ddc-86709f126190.jpg?v=1790191068"
    ],
    "video": "assets/video/shopify/mini-secretaria-instagram.mp4",
    "specs": {
      "Material": "Polietileno de alta resistência contra raios UV e impactos",
      "Funções": "Bandeja de apoio compacta para tesoura, saca-anzol, iscas e preparo rápido de montagens na praia",
      "Compatibilidade": "Encaixe em suportes de vara Slim, Premium ou canos de 2 polegadas",
      "Cores": "Azul, Branco, Preto, Azul Eco, Preto Eco e Branco Eco"
    },
    "section": "Lançamentos",
    "featured": true,
    "variantImageMap": {
      "Azul": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/Mini_Secretaria_Azul.jpg?v=1782215723",
      "Branco": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini-secretaria_branca.png?v=1782150309",
      "Preto": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini-secretaria.png?v=1782150309",
      "Azul Eco": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini_secretaria_azul_eco.jpg?v=1790191042",
      "Preto Eco": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini_secretaria_preto_eco_2.png?v=1782219420",
      "Branco Eco": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/mini_secretaria_branco_eco_75e8bd18-fd25-457f-9ddc-86709f126190.jpg?v=1790191068"
    }
  },
  {
    "id": 3,
    "slug": "atrativo-comum",
    "skuVariants": [{"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Amarelo"], "sku": "PA10412", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Amarelo Limão"], "sku": "PA10524", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Azul Claro"], "sku": "PA10423", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Azul Escuro"], "sku": "PA10422", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Branco"], "sku": "PA10414", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Laranja Neon"], "sku": "PA10413", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Marrom Claro"], "sku": "PA10426", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Marrom Escuro"], "sku": "PA10427", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Preto"], "sku": "PA10429", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Rosa Fluorescente"], "sku": "PA10420", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Translúcido"], "sku": "PA10411", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Uva"], "sku": "PA10421", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Verde Musgo"], "sku": "PA10428", "price": 5.8}, {"opts": ["Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades", "Vermelho"], "sku": "PA10419", "price": 5.8}],
    "category": "Atrativos",
    "name": "Atrativo Comum",
    "price": "R$ 5,80",
    "img": "assets/img/shopify/cap-atrativo.png",
    "link": "https://chumbadas.com.br/products/kit-atrativo-comum-5mm-5-filetes-com-10-unidades?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Kit Atrativo Comum 5mm - 5 Filetes com 10 Unidades",
        "R$ 5,80"
      ]
    ],
    "swatches": [
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Amarelo Limão",
        "#d9f99d"
      ],
      [
        "Azul Claro",
        "#38bdf8"
      ],
      [
        "Azul Escuro",
        "#1e3a8a"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Laranja Neon",
        "url(assets/images/cores/laranja-Neon.png)"
      ],
      [
        "Marrom Claro",
        "#d97706"
      ],
      [
        "Marrom Escuro",
        "#451a03"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Rosa Fluorescente",
        "#f472b6"
      ],
      [
        "Translúcido",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Uva",
        "#7c3aed"
      ],
      [
        "Verde Musgo",
        "#4d7c0f"
      ],
      [
        "Vermelho",
        "#dc2626"
      ]
    ],
    "description": "Atrativo para Pesca 5 mm<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">O Atrativo para pesca é o acessório essencial para os pescadores que buscam maximizar sua captura e tornar a pesca ainda mais emocionante. Cada saquinho contém 5 filetes de atrativos, e o melhor de tudo é que cada filete pode ser facilmente cortado em até 10 pequenos atrativos individuais, garantindo uma longa duração e economia, totalizando 50 pequenas bolinhas de atrativo. <br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">A principal função do Atrativo para Pesca é deixar a isca extremamente atrativa para os peixes tanto pela cor como pelo movimento. <br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Além disso, o Atrativo para pesca tem uma característica inovadora. Dependendo do tamanho do anzol e da quantidade de atrativos usados simultaneamente, ele pode proporcionar flutuabilidade à isca. Isso significa que você pode ajustar a quantidade de atrativos conforme sua preferência e o tipo de peixe que deseja atrair. Experimente diferentes combinações para alcançar resultados surpreendentes.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Outra vantagem incrível do Atrativo para pesca é sua capacidade de manter a isca na posição ideal. Muitas vezes, iscas afundam e acabam escondidas na areia, o que reduz a visibilidade para os peixes e diminui suas chances de sucesso na pesca. Com o Atrativo para pesca, você não precisa se preocupar com isso, pois ele ajuda a manter a isca flutuando sempre à vista dos peixes.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Destacar os atrativos é simples e prático, podendo ser facilmente feito à mão. Dessa forma, você pode ajustar o tamanho do atrativo de acordo com suas preferências e necessidades específicas para cada pescaria.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Principais recursos do Atrativo para pesca:<br data-mce-fragment=\"1\">- Atrativo altamente eficaz para diversas espécies de peixes;<br data-mce-fragment=\"1\">- Possibilidade de cortar até 10 atrativos por filete;<br data-mce-fragment=\"1\">- Ajuda a isca a flutuar, dependendo do tamanho do anzol e da quantidade de atrativos usados;<br data-mce-fragment=\"1\">- Evita que a isca afunde e fique escondida na areia;<br data-mce-fragment=\"1\">- Fácil de destacar e ajustar o tamanho dos atrativos.",
    "images": [
      "assets/img/shopify/cap-atrativo.png",
      "assets/img/shopify/capa-atrativo-holografico.png",
      "assets/img/shopify/capim-ruby.png",
      "assets/img/shopify/capim-ruby-emba.png",
      "assets/img/shopify/vermelho-holografico.png",
      "assets/img/shopify/vermelho-holografico-emba.png",
      "assets/img/shopify/ruby-dourado.png",
      "assets/img/shopify/ruby-dourado-emba.png",
      "assets/img/shopify/cha.png",
      "assets/img/shopify/roxo-estrelar.png",
      "assets/img/shopify/vel-da-noite.png",
      "assets/img/shopify/atrativo-rapadura.png",
      "assets/img/shopify/Pastel.jpg",
      "assets/img/shopify/medida_atrativo.jpg"
    ],
    "video": "assets/video/shopify/82fd8fd632894355bfdecab483748277.mp4",
    "specs": {
      "Material": "EVA Floating macio e flexível",
      "Conteúdo": "5 filetes com 10 unidades cada (Total de 50 atrativos por pacote)",
      "Função": "Flutuabilidade da isca, atração visual por cor/movimento e exposição do anzol",
      "Indicação": "Montagem de chicotes para pesca de praia (surfcasting) e costão"
    },
    "section": "Atrativos"
  },
  {
    "id": 4,
    "slug": "atrativo-holografico",
    "skuVariants": [{"opts": ["Beijo da Sombra", "Beijo da Sombra"], "sku": "PA10523", "price": 5.8}, {"opts": ["Capim Rubi", "Capim Rubi"], "sku": "PA10517", "price": 5.8}, {"opts": ["Chá", "Chá"], "sku": "PA10515", "price": 5.8}, {"opts": ["Luz Laranja", "Luz Laranja"], "sku": "PA10522", "price": 5.8}, {"opts": ["Pastel", "Pastel"], "sku": "AT0435005010", "price": 5.8}, {"opts": ["Rubi Dourado", "Rubi Dourado"], "sku": "PA10516", "price": 5.8}, {"opts": ["Rapadura", "Rapadura"], "sku": "PA10731", "price": 5.8}, {"opts": ["Roxo Estelar", "Roxo Estelar"], "sku": "PA10520", "price": 5.8}, {"opts": ["Salmão Radiante", "Salmão Radiante"], "sku": "PA10519", "price": 5.8}, {"opts": ["Verde Cósmico", "Verde Cósmico"], "sku": "PA10518", "price": 5.8}, {"opts": ["Vermelho Holográfico", "Vermelho Holográfico"], "sku": "PA10521", "price": 5.8}, {"opts": ["Véu da Noite", "Véu da Noite"], "sku": "PA10514", "price": 5.8}],
    "category": "Atrativos",
    "name": "Atrativo Holográfico",
    "price": "R$ 5,80",
    "img": "assets/img/shopify/capa-atrativo-holografico.png",
    "link": "https://chumbadas.com.br/products/kit-atrativo-holografico-5mm-5-filetes-com-10-unidades?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Beijo da Sombra",
        "R$ 5,80"
      ],
      [
        "Capim Rubi",
        "R$ 5,80"
      ],
      [
        "Chá",
        "R$ 5,80"
      ],
      [
        "Luz Laranja",
        "R$ 5,80"
      ],
      [
        "Pastel",
        "R$ 5,80"
      ],
      [
        "Rapadura",
        "R$ 5,80"
      ],
      [
        "Roxo Estelar",
        "R$ 5,80"
      ],
      [
        "Rubi Dourado",
        "R$ 5,80"
      ],
      [
        "Salmão Radiante",
        "R$ 5,80"
      ],
      [
        "Verde Cósmico",
        "R$ 5,80"
      ],
      [
        "Vermelho Holográfico",
        "R$ 5,80"
      ],
      [
        "Véu da Noite",
        "R$ 5,80"
      ]
    ],
    "swatches": [
      [
        "Beijo da Sombra",
        "url(assets/img/shopify/holografico-beijo-da-sombra.jpg) center/cover"
      ],
      [
        "Capim Rubi",
        "url(assets/img/shopify/holografico-capim-rubi.jpg) center/cover"
      ],
      [
        "Chá",
        "url(assets/img/shopify/holografico-chá---pastel.jpg) center/cover"
      ],
      [
        "Luz Laranja",
        "url(assets/img/shopify/holografico-luz-laranja.jpg) center/cover"
      ],
      [
        "Pastel",
        "url(assets/img/shopify/Pastel.jpg) center/cover"
      ],
      [
        "Rapadura",
        "url(assets/img/shopify/holografico-rapadura.jpg) center/cover"
      ],
      [
        "Roxo Estelar",
        "url(assets/img/shopify/holografico-roxo-estrelnar.jpg) center/cover"
      ],
      [
        "Rubi Dourado",
        "url(assets/img/shopify/holografico-rubi-dourado.jpg) center/cover"
      ],
      [
        "Salmão Radiante",
        "url(assets/img/shopify/holografico-salmão-radiante.jpg) center/cover"
      ],
      [
        "Verde Cósmico",
        "url(assets/img/shopify/holografico-verde-cósmico.jpg) center/cover"
      ],
      [
        "Vermelho Holográfico",
        "url(assets/img/shopify/holografico-vermelho-holográfico.jpg) center/cover"
      ],
      [
        "Véu da Noite",
        "url(assets/img/shopify/holografico-véu-da-noite.jpg) center/cover"
      ]
    ],
    "description": "Atrativo para Pesca 5 mm<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">O Atrativo para pesca é o acessório essencial para os pescadores que buscam maximizar sua captura e tornar a pesca ainda mais emocionante. Cada saquinho contém 5 filetes de atrativos, e o melhor de tudo é que cada filete pode ser facilmente cortado em até 10 pequenos atrativos individuais, garantindo uma longa duração e economia, totalizando 50 pequenas bolinhas de atrativo. <br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">A principal função do Atrativo para Pesca é deixar a isca extremamente atrativa para os peixes tanto pela cor como pelo movimento. <br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Além disso, o Atrativo para pesca tem uma característica inovadora. Dependendo do tamanho do anzol e da quantidade de atrativos usados simultaneamente, ele pode proporcionar flutuabilidade à isca. Isso significa que você pode ajustar a quantidade de atrativos conforme sua preferência e o tipo de peixe que deseja atrair. Experimente diferentes combinações para alcançar resultados surpreendentes.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Outra vantagem incrível do Atrativo para pesca é sua capacidade de manter a isca na posição ideal. Muitas vezes, iscas afundam e acabam escondidas na areia, o que reduz a visibilidade para os peixes e diminui suas chances de sucesso na pesca. Com o Atrativo para pesca, você não precisa se preocupar com isso, pois ele ajuda a manter a isca flutuando sempre à vista dos peixes.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Destacar os atrativos é simples e prático, podendo ser facilmente feito à mão. Dessa forma, você pode ajustar o tamanho do atrativo de acordo com suas preferências e necessidades específicas para cada pescaria.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Principais recursos do Atrativo para pesca:<br data-mce-fragment=\"1\">- Atrativo altamente eficaz para diversas espécies de peixes;<br data-mce-fragment=\"1\">- Possibilidade de cortar até 10 atrativos por filete;<br data-mce-fragment=\"1\">- Ajuda a isca a flutuar, dependendo do tamanho do anzol e da quantidade de atrativos usados;<br data-mce-fragment=\"1\">- Evita que a isca afunde e fique escondida na areia;<br data-mce-fragment=\"1\">- Fácil de destacar e ajustar o tamanho dos atrativos.",
    "images": [
      "assets/img/shopify/capa-atrativo-holografico.png",
      "assets/img/shopify/holografico-beijo-da-sombra.jpg",
      "assets/img/shopify/holografico-capim-rubi.jpg",
      "assets/img/shopify/holografico-chá---pastel.jpg",
      "assets/img/shopify/holografico-luz-laranja.jpg",
      "assets/img/shopify/holografico-roxo-estrelnar.jpg",
      "assets/img/shopify/holografico-rubi-dourado.jpg",
      "assets/img/shopify/holografico-salmão-radiante.jpg",
      "assets/img/shopify/holografico-verde-cósmico.jpg",
      "assets/img/shopify/holografico-vermelho-holográfico.jpg",
      "assets/img/shopify/holografico-véu-da-noite.jpg"
    ],
    "video": "assets/video/shopify/82fd8fd632894355bfdecab483748277.mp4",
    "specs": {
      "Material": "EVA Floating macio e flexível com brilho holográfico",
      "Conteúdo": "5 filetes com 10 unidades cada (Total de 50 atrativos por pacote)",
      "Função": "Flutuabilidade da isca, atração visual por cor/movimento e exposição do anzol",
      "Indicação": "Montagem de chicotes para pesca de praia (surfcasting) e costão"
    },
    "section": "Atrativos"
  },
  {
    "id": 5,
    "slug": "mini-atrativo-comum",
    "skuVariants": [{"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Amarelo"], "sku": "PA11847", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Amarelo Limão"], "sku": "PA11827", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Azul Claro"], "sku": "PA11840", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Branco"], "sku": "PA11845", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Azul Escuro"], "sku": "PA11841", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Laranja Neon"], "sku": "PA11846", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Marrom Claro"], "sku": "PA11839", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Marrom Escuro"], "sku": "PA11838", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Preto"], "sku": "PA11836", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Rosa Fluorescente"], "sku": "PA11843", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Translúcido"], "sku": "PA11848", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Uva"], "sku": "PA11842", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Verde Musgo"], "sku": "PA11837", "price": 4.9}, {"opts": ["Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades", "Vermelho"], "sku": "PA11844", "price": 4.9}],
    "category": "Atrativos",
    "name": "Mini Atrativo Comum",
    "price": "R$ 4,90",
    "img": "assets/images/mini-atrativo-comum-amarelo-e99da884.jpg",
    "link": "https://chumbadas.com.br/products/kit-mini-atrativo-comum?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Kit Mini Atrativo Comum 3mm - 5 Filetes com 10 Unidades",
        "R$ 4,90"
      ]
    ],
    "swatches": [
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Amarelo Limão",
        "#d9f99d"
      ],
      [
        "Azul Claro",
        "#38bdf8"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Azul Escuro",
        "#1e3a8a"
      ],
      [
        "Laranja Neon",
        "url(assets/images/cores/laranja-Neon.png)"
      ],
      [
        "Marrom Claro",
        "#d97706"
      ],
      [
        "Marrom Escuro",
        "#451a03"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Rosa Fluorescente",
        "#f472b6"
      ],
      [
        "Translúcido",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Uva",
        "#7c3aed"
      ],
      [
        "Verde Musgo",
        "#4d7c0f"
      ],
      [
        "Vermelho",
        "#dc2626"
      ]
    ],
    "description": "Os atrativos da Chumbada Oficial são referências no mercado pelo alto apelo visual e durabilidade na água. Fabricados com pigmentação brilhante e reflexos holográficos de alta qualidade, garantem destaque extra para suas montagens e iscas, aumentando significativamente a taxa de capturas.",
    "images": [
      "assets/images/mini-atrativo-comum-amarelo-e99da884.jpg"
    ],
    "video": "assets/video/shopify/82fd8fd632894355bfdecab483748277.mp4",
    "specs": {
      "Material": "EVA Floating macio e flexível",
      "Conteúdo": "5 filetes com 10 unidades cada (Total de 50 atrativos por pacote)",
      "Função": "Flutuabilidade da isca, atração visual por cor/movimento e exposição do anzol",
      "Indicação": "Montagem de chicotes para pesca de praia (surfcasting) e costão"
    },
    "section": "Atrativos"
  },
  {
    "id": 6,
    "slug": "mini-atrativo-holografico",
    "skuVariants": [{"opts": ["Beijo da Sombra", "Beijo da Sombra"], "sku": "PA11828", "price": 4.9}, {"opts": ["Capim Rubi", "Capim Rubi"], "sku": "PA11832", "price": 4.9}, {"opts": ["Chá", "Chá"], "sku": "PA11834", "price": 4.9}, {"opts": ["Luz Laranja", "Luz Laranja"], "sku": "PA11850", "price": 4.9}, {"opts": ["Roxo Estelar", "Roxo Estelar"], "sku": "PA11829", "price": 4.9}, {"opts": ["Rubi Dourado", "Rubi Dourado"], "sku": "PA11833", "price": 4.9}, {"opts": ["Salmão Radiante", "Salmão Radiante"], "sku": "PA11830", "price": 4.9}, {"opts": ["Verde Cósmico", "Verde Cósmico"], "sku": "PA11831", "price": 4.9}, {"opts": ["Vermelho Holográfico", "Vermelho Holográfico"], "sku": "PA11856", "price": 4.9}, {"opts": ["Véu da Noite", "Véu da Noite"], "sku": "PA11835", "price": 4.9}],
    "category": "Atrativos",
    "name": "Mini Atrativo Holográfico",
    "price": "R$ 4,90",
    "img": "assets/img/shopify/capa-atrativo-holografico.png",
    "link": "https://chumbadas.com.br/products/kit-mini-atrativo-holografico?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Beijo da Sombra",
        "R$ 4,90"
      ],
      [
        "Capim Rubi",
        "R$ 4,90"
      ],
      [
        "Chá",
        "R$ 4,90"
      ],
      [
        "Luz Laranja",
        "R$ 4,90"
      ],
      [
        "Roxo Estelar",
        "R$ 4,90"
      ],
      [
        "Rubi Dourado",
        "R$ 4,90"
      ],
      [
        "Salmão Radiante",
        "R$ 4,90"
      ],
      [
        "Verde Cósmico",
        "R$ 4,90"
      ],
      [
        "Vermelho Holográfico",
        "R$ 4,90"
      ],
      [
        "Véu da Noite",
        "R$ 4,90"
      ]
    ],
    "swatches": [
      [
        "Beijo da Sombra",
        "url(assets/img/shopify/holografico-beijo-da-sombra.jpg) center/cover"
      ],
      [
        "Capim Rubi",
        "url(assets/img/shopify/holografico-capim-rubi.jpg) center/cover"
      ],
      [
        "Chá",
        "url(assets/img/shopify/holografico-chá---pastel.jpg) center/cover"
      ],
      [
        "Luz Laranja",
        "url(assets/img/shopify/holografico-luz-laranja.jpg) center/cover"
      ],
      [
        "Roxo Estelar",
        "url(assets/img/shopify/holografico-roxo-estrelnar.jpg) center/cover"
      ],
      [
        "Rubi Dourado",
        "url(assets/img/shopify/holografico-rubi-dourado.jpg) center/cover"
      ],
      [
        "Salmão Radiante",
        "url(assets/img/shopify/holografico-salmão-radiante.jpg) center/cover"
      ],
      [
        "Verde Cósmico",
        "url(assets/img/shopify/holografico-verde-cósmico.jpg) center/cover"
      ],
      [
        "Vermelho Holográfico",
        "url(assets/img/shopify/holografico-vermelho-holográfico.jpg) center/cover"
      ],
      [
        "Véu da Noite",
        "url(assets/img/shopify/holografico-véu-da-noite.jpg) center/cover"
      ]
    ],
    "description": "Atrativo para Pesca 5 mm<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">O Atrativo para pesca é o acessório essencial para os pescadores que buscam maximizar sua captura e tornar a pesca ainda mais emocionante. Cada saquinho contém 5 filetes de atrativos, e o melhor de tudo é que cada filete pode ser facilmente cortado em até 10 pequenos atrativos individuais, garantindo uma longa duração e economia, totalizando 50 pequenas bolinhas de atrativo. <br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">A principal função do Atrativo para Pesca é deixar a isca extremamente atrativa para os peixes tanto pela cor como pelo movimento. <br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Além disso, o Atrativo para pesca tem uma característica inovadora. Dependendo do tamanho do anzol e da quantidade de atrativos usados simultaneamente, ele pode proporcionar flutuabilidade à isca. Isso significa que você pode ajustar a quantidade de atrativos conforme sua preferência e o tipo de peixe que deseja atrair. Experimente diferentes combinações para alcançar resultados surpreendentes.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Outra vantagem incrível do Atrativo para pesca é sua capacidade de manter a isca na posição ideal. Muitas vezes, iscas afundam e acabam escondidas na areia, o que reduz a visibilidade para os peixes e diminui suas chances de sucesso na pesca. Com o Atrativo para pesca, você não precisa se preocupar com isso, pois ele ajuda a manter a isca flutuando sempre à vista dos peixes.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Destacar os atrativos é simples e prático, podendo ser facilmente feito à mão. Dessa forma, você pode ajustar o tamanho do atrativo de acordo com suas preferências e necessidades específicas para cada pescaria.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Principais recursos do Atrativo para pesca:<br data-mce-fragment=\"1\">- Atrativo altamente eficaz para diversas espécies de peixes;<br data-mce-fragment=\"1\">- Possibilidade de cortar até 10 atrativos por filete;<br data-mce-fragment=\"1\">- Ajuda a isca a flutuar, dependendo do tamanho do anzol e da quantidade de atrativos usados;<br data-mce-fragment=\"1\">- Evita que a isca afunde e fique escondida na areia;<br data-mce-fragment=\"1\">- Fácil de destacar e ajustar o tamanho dos atrativos.",
    "images": [
      "assets/img/shopify/capa-atrativo-holografico.png",
      "assets/img/shopify/holografico-beijo-da-sombra.jpg",
      "assets/img/shopify/holografico-capim-rubi.jpg",
      "assets/img/shopify/holografico-chá---pastel.jpg",
      "assets/img/shopify/holografico-luz-laranja.jpg",
      "assets/img/shopify/holografico-roxo-estrelnar.jpg",
      "assets/img/shopify/holografico-rubi-dourado.jpg",
      "assets/img/shopify/holografico-salmão-radiante.jpg",
      "assets/img/shopify/holografico-verde-cósmico.jpg",
      "assets/img/shopify/holografico-vermelho-holográfico.jpg",
      "assets/img/shopify/holografico-véu-da-noite.jpg"
    ],
    "video": "assets/video/shopify/82fd8fd632894355bfdecab483748277.mp4",
    "specs": {
      "Material": "EVA Floating macio e flexível com brilho holográfico",
      "Conteúdo": "5 filetes com 10 unidades cada (Total de 50 atrativos por pacote)",
      "Função": "Flutuabilidade da isca, atração visual por cor/movimento e exposição do anzol",
      "Indicação": "Montagem de chicotes para pesca de praia (surfcasting) e costão"
    },
    "section": "Atrativos"
  },
  {
    "id": 36,
    "slug": "rotor-de-engate-rapido-cabeca-de-cobra",
    "skuVariants": [{"opts": ["P — Pacote com 8 unidades"], "sku": "PA10298", "price": 8.1}, {"opts": ["G — Pacote com 8 unidades"], "sku": "PA10299", "price": 8.1}],
    "category": "Montagem",
    "name": "Rotor de Engate Rápido Cabeça de Cobra",
    "price": "R$ 8,10",
    "img": "assets/img/shopify/Rotor-Cabeca-de-Cobra-capa.png",
    "link": "https://chumbadas.com.br/products/rotor-de-engate-rapido-cabeca-de-cobra?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p><span>Rotor de Engate Rápido Cabeça de Cobra</span></p>\n<p><span>P - Chicote até 0,40 e pernada 0,20 a 0,28</span></p>\n<p><span>G - Chicote até 0,62 e pernada 0,28 a 0,42</span></p>\n<p><span>Contem 8 Unidades</span></p>",
    "images": [
      "assets/img/shopify/Rotor-Cabeca-de-Cobra-capa.png",
      "assets/img/shopify/Rotor-Cabeca-de-Cobra-dedo_798be5e7-17cc-4cea-aa37-0c4e04b334d4.png",
      "assets/img/shopify/Rotor-Cabeca-de-Cobra_8c7cb230-87a7-4298-9401-c5de59872242.png",
      "assets/img/shopify/Rotor-Cabeca-de-Cobra-2_acf4c8ce-cb38-45f2-98c2-dd3a10be944f.png",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/Rotor-Cabeca-de-Cobra-capa.png?v=1725025650",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/Rotor-Cabeca-de-Cobra-dedo_798be5e7-17cc-4cea-aa37-0c4e04b334d4.png?v=1725025653",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/Rotor-Cabeca-de-Cobra_8c7cb230-87a7-4298-9401-c5de59872242.png?v=1725025653",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/Rotor-Cabeca-de-Cobra-2_acf4c8ce-cb38-45f2-98c2-dd3a10be944f.png?v=1725025653"
    ],
    "video": "",
    "specs": {
      "Material": "Aço carbono e latão niquelado",
      "Conteúdo": "8 unidades por embalagem",
      "Tamanhos": "P (Chicotes até 0,40mm / Pernadas 0,20 a 0,28mm) | G (Chicotes até 0,62mm / Pernadas 0,28 a 0,42mm)",
      "Função": "Troca rápida de pernadas sem nós e rotação anti-torção"
    },
    "section": "Montagem",
    "vars": [
      [
        "P — Pacote com 8 unidades",
        "R$ 8,10"
      ],
      [
        "G — Pacote com 8 unidades",
        "R$ 8,10"
      ]
    ],
    "variantImageMap": {
      "P — Pacote com 8 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/Rotor-Cabeca-de-Cobra-2_acf4c8ce-cb38-45f2-98c2-dd3a10be944f.png?v=1725025653",
      "G — Pacote com 8 unidades": "assets/img/shopify/Rotor-Cabeca-de-Cobra-capa.png"
    }
  },
  {
    "id": 28,
    "slug": "no-de-correr-kit-com-4-pecas",
    "skuVariants": [{"opts": [], "sku": "PA10418", "price": 8.14}],
    "category": "Montagem",
    "name": "Nó de Correr Kit com 4 peças",
    "price": "R$ 8,14",
    "img": "assets/img/shopify/no-de-correr-capa.png",
    "link": "https://chumbadas.com.br/products/kit-no-de-correr?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p data-mce-fragment=\"1\"><span data-mce-fragment=\"1\">O nó de correr é um componente fundamental na pesca, atuando como um stopper versátil que permite ajustar a posição das pernadas de acordo com as diferentes situações de pesca. Cada saquinho contém quatro conjuntos, totalizando doze nós de correr, oferecendo amplas opções de configuração.</span></p>\n<p data-mce-fragment=\"1\"><span data-mce-fragment=\"1\">A utilização desse nó é simples e eficaz. Primeiro, você deve passar a linha pelo canal presente na pega de plástico. Em seguida, transfira o nó de correr para a linha e realize o aperto de acordo com a pressão desejada. Após garantir a fixação adequada, é recomendado cortar o excesso de linha, deixando cerca de 1,5 mm de ponta.</span></p>\n<p data-mce-fragment=\"1\"><span data-mce-fragment=\"1\">Esse conjunto é especialmente projetado para otimizar a técnica do nó de correr. A linha especial oferece resistência ideal sem prejudicar sua integridade, proporcionando uma montagem confiável dos chicotes de pesca.</span></p>\n<p data-mce-fragment=\"1\"><span data-mce-fragment=\"1\">Uma sugestão de montagem é a seguinte: comece com um nó de correr depois acrescente uma miçanga microtubo, coloque o rotor de engate rápido (cabeça de cobra ou V) se preferir miçanga rotor, coloque outra miçanga microtubo e, por fim, o nó de correr novamente. Essa configuração pode ser repetida caso você esteja montando um chicote para duas pernadas. Dessa forma, você terá uma montagem sólida e eficaz, pronta para enfrentar diversas situações de pesca.</span></p>\n<p data-mce-fragment=\"1\"><span data-mce-fragment=\"1\">É possível usar o nó de correr para ajustes de altura de bóias, ou outras montagem que necessitem de trava na linha e que sejam ajustáveis. Lembrando sempre de ajustar a técnica e os componentes conforme as espécies alvo e as condições do ambiente aquático. Com essas orientações, você estará preparado para aproveitar ao máximo suas sessões de pesca com a confiança de que seu equipamento está bem montado e configurado.</span></p>",
    "images": [
      "assets/img/shopify/no-de-correr-capa.png",
      "assets/img/shopify/no-de-correr-p-embalagem.png",
      "assets/img/shopify/no-de-correr-p-embalagem-costas.png",
      "assets/img/shopify/no-de-correr-m-embalagem.png"
    ],
    "video": "",
    "specs": {
      "Material": "Linha multifilamento especial de alta resistência e guias plásticos",
      "Conteúdo": "4 suportes plásticos guia com 3 nós cada (Total de 12 nós de correr por pacote)",
      "Indicação": "Montagem de chicotes de pesca, pernadas reguláveis e ajuste de altura de boias",
      "Função": "Atuar como trava/stopper móvel ajustável sem danificar ou marcar a linha principal"
    },
    "section": "Montagem"
  },
  {
    "id": 39,
    "slug": "snap-universal-cobreno-g",
    "skuVariants": [{"opts": ["Amarelo"], "sku": "PA10127"}, {"opts": ["Azul Bic"], "sku": "PA10128"}, {"opts": ["Azul Claro"], "sku": "PA10129"}, {"opts": ["Cinza"], "sku": "PA10130"}, {"opts": ["Laranja"], "sku": "PA10131"}, {"opts": ["Marrom"], "sku": "PA10132"}, {"opts": ["Preto"], "sku": "PA10133"}, {"opts": ["Rosa"], "sku": "PA10134"}, {"opts": ["Translúcido"], "sku": "PA10135"}, {"opts": ["Verde"], "sku": "PA10137"}, {"opts": ["Vermelho"], "sku": "PA10138"}],
    "category": "Montagem",
    "name": "Snap Universal + Cobre nó G",
    "price": "R$ 4,39",
    "img": "assets/img/shopify/snap-mais-cobre-no-capa.png",
    "link": "https://chumbadas.com.br/products/kit-snap-cobre-no-g-20-unidades-de-cada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Azul Bic",
        "#002fa7"
      ],
      [
        "Azul Claro",
        "#38bdf8"
      ],
      [
        "Cinza",
        "#94a3b8"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Marrom",
        "#78350f"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Translúcido",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Verde",
        "#22c55e"
      ],
      [
        "Vermelho",
        "#dc2626"
      ]
    ],
    "description": "<p>Snap Chumbada e Cobre Nó a união perfeita entre praticidade e segurança, o Snap Chumbada possui uma ponta arredondada facilitando o movimento entre a Chumbada e o chicote de pesca.</p>",
    "images": [
      "assets/img/shopify/snap-mais-cobre-no-capa.png",
      "assets/img/shopify/snap-mais-cobre-no-amarelo.png",
      "assets/img/shopify/snap-mais-cobre-no-verde-escuro.png",
      "assets/img/shopify/snap-mais-cobre-no-vermelho.png",
      "assets/img/shopify/snap-mais-cobre-no-azul.png",
      "assets/img/shopify/snap-mais-cobre-no-azul-claro.png",
      "assets/img/shopify/snap-mais-cobre-no-cinza.png",
      "assets/img/shopify/snap-mais-cobre-no-laranja.png",
      "assets/img/shopify/snap-mais-cobre-no-marrom.png",
      "assets/img/shopify/snap-mais-cobre-no-preto.png",
      "assets/img/shopify/snap-mais-cobre-no-rosa.png",
      "assets/img/shopify/snap-mais-cobre-no-translucido.png",
      "assets/img/shopify/snap-mais-cobre-no-verde.png"
    ],
    "video": "",
    "specs": {
      "Material": "Snap em aço inox e protetor Cobrenó em borracha termoplástica",
      "Indicação": "Conexão rápida entre chumbada e chicote de pesca",
      "Função": "Facilitar a troca de chumbadas e proteger o nó contra enroscos e sujeira"
    },
    "section": "Montagem"
  },
  {
    "id": 40,
    "slug": "stopper-oliva-p-m-g",
    "skuVariants": [{"opts": ["P"], "sku": "PA10067", "price": 8.13}, {"opts": ["M"], "sku": "PA10068", "price": 8.13}, {"opts": ["G"], "sku": "PA10069", "price": 8.13}],
    "category": "Montagem",
    "name": "Stopper Oliva P, M, G",
    "price": "R$ 8,13",
    "img": "assets/img/shopify/Stopper-oliva-grande-capa-2.png",
    "link": "https://chumbadas.com.br/products/stopper-modelo-oliva?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 8,13"
      ],
      [
        "M",
        "R$ 8,13"
      ],
      [
        "G",
        "R$ 8,13"
      ]
    ],
    "description": "<p>Stopper Modelo Oliva: Regulagem Precisa, Versatilidade e Segurança na captura do peixe.</p>\n<p>O Stopper modelo Oliva é muito mais do que um acessório para regulagem de linha; é uma solução inteligente que combina praticidade e segurança, especialmente em pescarias desafiadoras. Feito de borracha de alta qualidade, ele desliza com leve pressão na linha, permitindo ajustes precisos na altura da boia ou da pernada, atendendo diferentes situações como montagens de chicotes de pescas de praia ou Down Shot.</p>\n<p>Um detalhe importante, mas pouco observado, é sua função como um verdadeiro fusível na linha, oferecendo segurança durante a briga com o peixe. Quando o peixe oferece resistência e há risco de rasgar a boca ou estourar o anzol, o Stopper entra em ação. Ele desliza suavemente pela linha principal, sem deixar a linha afrouxar, mas aliviando a pressão sobre a membrana sensível da boca do peixe. Isso faz do Stopper modelo Oliva indispensável para pescarias onde os peixes têm bocas frágeis e delicadas.</p>\n<p>Na briga com o peixe, vários fatores trabalham em conjunto para absorver o impacto: a mola representada pela torção do caniço, a elasticidade da linha, o freio do molinete ou da carretilha, e, com o Stopper, você adiciona mais uma camada de proteção — o deslize controlado na linha. Esse sistema reduz significativamente os riscos de perder o peixe e aumenta suas chances de um combate bem-sucedido.</p>\n<p>Com um design discreto e hidrodinâmico, o modelo Oliva garante naturalidade ao conjunto e excelente performance em qualquer ambiente. Seja para ajustes precisos ou segurança em sua captura, o Stopper modelo Oliva é a ferramenta indispensável para pescadores exigentes.</p>",
    "images": [
      "assets/img/shopify/Stopper-oliva-grande-capa-2.png",
      "assets/img/shopify/StopperP2_38b5983f-b1ee-449f-b6c8-58ecb14ea751.jpg",
      "assets/img/shopify/StopperM2_f4649fb4-bd6b-4bf4-a45b-d044d76daff2.jpg",
      "assets/img/shopify/StopperG2_28f89b31-445e-4f75-af2c-5948993bd089.jpg"
    ],
    "video": "assets/video/shopify/ef8ebb2364fb477a9b7803972081da0f.mp4",
    "specs": {
      "Material": "Borracha macia de alta qualidade (Alta aderência)",
      "Função": "Limitador/Stopper móvel ajustável, regulagem de pernadas/boias e fusível de impacto na linha",
      "Indicação": "Chicotes de pesca de praia, costão e montagens Down Shot"
    },
    "section": "Montagem"
  },
  {
    "id": 41,
    "slug": "stopper-cilindrico-p-m-g",
    "skuVariants": [{"opts": ["P"], "sku": "PA10393", "price": 8.13}, {"opts": ["M"], "sku": "PA10392", "price": 8.13}, {"opts": ["G"], "sku": "PA10391", "price": 8.13}],
    "category": "Montagem",
    "name": "Stopper Cilíndrico P, M, G",
    "price": "R$ 8,13",
    "img": "assets/img/shopify/Stopper-cilindrico-capa.png",
    "link": "https://chumbadas.com.br/products/stopper-modelo-cilindrico?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 8,13"
      ],
      [
        "M",
        "R$ 8,13"
      ],
      [
        "G",
        "R$ 8,13"
      ]
    ],
    "description": "<p><span>O Stopper Cilíndrico da Chumbada Oficial é uma segunda opção em relação ao modelo anterior, oferecendo as mesmas qualidades e características, porém com uma aderência aprimorada para situações que exigem uma trava mais firme. Assim como o modelo arredondado anterior, o Stopper Cilíndrico é vendido o kit com dois fardos contendo 10 unidades cada.</span></p>\n<p><span> Uma característica distintiva do Stopper Cilíndrico da Chumbada Oficial é a sua pega anatômica, projetada para facilitar a transferência do stopper para a linha do chicote de pesca. Essa pega ergonômica foi desenvolvida visando proporcionar conforto e precisão durante o manuseio, tornando a fixação na linha mais fácil e eficiente. </span></p>\n<p><span>Além disso, nossos stoppers são montados com cabos de aço colados, eliminando qualquer aborrecimento de escaparem durante a montagem. Essa construção confiável e durável garante que os stoppers permaneçam firmemente fixados à linha, mesmo em situações de alta pressão. </span></p>\n<p><span>O Stopper Cilíndrico da Chumbada Oficial é uma escolha confiável para pescadores que procuram uma opção adicional que ofereça uma trava sólida e segura. Sua aderência aprimorada proporciona maior segurança ao garantir que o stopper permaneça no lugar desejado, mesmo durante as situações mais desafiadoras de pesca. </span></p>",
    "images": [
      "assets/img/shopify/Stopper-cilindrico-capa.png",
      "assets/img/shopify/Embalagem-Stopper-cilindrico-M.png",
      "assets/img/shopify/Embalagem-Stopper-cilindrico-P.png",
      "assets/img/shopify/Embalagem-Stopper-cilindrico-G.png",
      "assets/img/shopify/Stopper-cilindrico-G_d22c0f54-7417-4703-ad9b-cf8e4e892443.png",
      "assets/img/shopify/Stopper-cilindrico-M_e5d28792-032c-4b56-97f1-3c63cc258644.png",
      "assets/img/shopify/Stopper-cilindrico-P_ebba56f0-32d5-4c1c-8cb5-51640feb938c.png"
    ],
    "video": "assets/video/shopify/ef8ebb2364fb477a9b7803972081da0f.mp4",
    "specs": {
      "Material": "Borracha de alta aderência com cabo de aço de transferência",
      "Conteúdo": "Kit com 2 fardos contendo 10 unidades cada (Total 20 stoppers)",
      "Diferencial": "Fixação ultra firme com pega anatômica e cabo de aço colado",
      "Indicação": "Travas seguras em linhas de chicote para pesca pesada ou praia"
    },
    "section": "Montagem"
  },
  {
    "id": 43,
    "slug": "micanga-de-vidro",
    "skuVariants": [{"opts": ["Pacote com 500", "Amarela"], "sku": "PA10071", "price": 6.2}, {"opts": ["Pacote com 500", "Areia"], "sku": "PA10075", "price": 6.2}, {"opts": ["Pacote com 500", "Azul Clara"], "sku": "PA10076", "price": 6.2}, {"opts": ["Pacote com 500", "Azul Escura"], "sku": "PA10077", "price": 6.2}, {"opts": ["Pacote com 500", "Camaleão"], "sku": "PA10078", "price": 6.2}, {"opts": ["Pacote com 500", "Cristal"], "sku": "PA10079", "price": 6.2}, {"opts": ["Pacote com 500", "Laranja"], "sku": "PA10080", "price": 6.2}, {"opts": ["Pacote com 500", "Marrom"], "sku": "PA10081", "price": 6.2}, {"opts": ["Pacote com 500", "Rosa"], "sku": "PA10082", "price": 6.2}, {"opts": ["Pacote com 500", "Verde"], "sku": "PA10083", "price": 6.2}, {"opts": ["Pacote com 500", "Vermelha"], "sku": "PA10084", "price": 6.2}],
    "category": "Montagem",
    "name": "Miçanga de Vidro",
    "price": "R$ 6,20",
    "img": "assets/img/shopify/micanga-de-vidro-capa.png",
    "link": "https://chumbadas.com.br/products/micangas-de-vidro-pacote-com-500?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Pacote com 500",
        "R$ 6,20"
      ]
    ],
    "swatches": [
      [
        "Amarela",
        "#facc15"
      ],
      [
        "Areia",
        "#ece0ca"
      ],
      [
        "Azul Clara",
        "#38bdf8"
      ],
      [
        "Azul Escura",
        "#1e3a8a"
      ],
      [
        "Camaleão",
        "linear-gradient(45deg, #3b82f6, #10b981, #f59e0b)"
      ],
      [
        "Cristal",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Marrom",
        "#78350f"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Verde",
        "#22c55e"
      ],
      [
        "Vermelha",
        "#dc2626"
      ]
    ],
    "description": "<p>Para usos diversos</p>\n<p>Diâmetro Externo 2,5mm</p>\n<p>Ideal para linhas de até 0,8mm</p>\n<p>Contém 500 unidades</p>",
    "images": [
      "assets/img/shopify/micanga-de-vidro-capa.png",
      "assets/img/shopify/micanga-de-vidro-amarela.png",
      "assets/img/shopify/micanga-de-vidro-areia.png",
      "assets/img/shopify/micanga-de-vidro-azul-claro.png",
      "assets/img/shopify/micanga-de-vidro-azul-escuro.png",
      "assets/img/shopify/micanga-de-vidro-camaleao.png",
      "assets/img/shopify/micanga-de-vidro-cristal.png",
      "assets/img/shopify/micanga-de-vidro-laranja.png",
      "assets/img/shopify/micanga-de-vidro-marrom.png",
      "assets/img/shopify/micanga-de-vidro-verde.png",
      "assets/img/shopify/micanga-de-vidro-vermelha.png",
      "assets/img/shopify/micanga-rosa.png"
    ],
    "video": "",
    "specs": {
      "Material": "Vidro lapidado",
      "Conteúdo": "1 Unidade",
      "Diâmetro": "2,5mm"
    },
    "section": "Montagem"
  },
  {
    "id": 44,
    "slug": "micangas-de-latao-pacote-com-30",
    "skuVariants": [{"opts": [], "sku": "PA10070", "price": 8.5}],
    "category": "Montagem",
    "name": "Miçangas de Latão (Pacote com 30)",
    "price": "R$ 8,50",
    "img": "assets/img/shopify/latao-capa.png",
    "link": "https://chumbadas.com.br/products/micangas-de-latao-pacote-com-30?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>Miçanga de Latão para usos diversos.</p>\n<p>Diâmetro externo 2,9mm</p>\n<p>Ideal para linhas de até 0,7mm</p>\n<p>As miçangas de latão possuem um lado plano que irá ficar em contato com o rotor e um lado côncavo que irá ficar em contato com o Stopper de borracha ou nó de correr.</p>\n<p>É aconselhável o uso de apenas uma miçanga côncava na parte inferior do rotor e outra miçanga de vidro na parte superior do rotor.</p>",
    "images": [
      "assets/img/shopify/latao-capa.png",
      "assets/img/shopify/MicangadeLatao.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Latão maciço",
      "Diâmetro": "2,9mm"
    },
    "section": "Montagem"
  },
  {
    "id": 45,
    "slug": "kit-enrolador",
    "skuVariants": [
      {
        "opts": [
          "Natural"
        ],
        "sku": "'13410101"
      },
      {
        "opts": [
          "Roxo Metálico"
        ],
        "sku": "'134110102"
      },
      {
        "opts": [
          "Laranja Metálico"
        ],
        "sku": "'13410104"
      }
    ],
    "category": "Montagem",
    "name": "Kit Enrolador",
    "price": "a partir de R$ 135,00",
    "img": "assets/img/shopify/kit-enrolador-natural.png",
    "link": "https://chumbadas.com.br/products/kit-enrolador?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Natural",
        "R$ 135,00"
      ],
      [
        "Roxo Metálico",
        "R$ 150,00"
      ],
      [
        "Laranja Metálico",
        "R$ 150,00"
      ]
    ],
    "description": "<p>o KIT ENROLADOR é composto por 6 peças em alumínio:</p>\n<p>-Adaptador de mandril eixo 9mm</p>\n<p>-Parafuso especial 150mm</p>\n<p>-Parafuso especial 100mm</p>\n<p>-Calço 35mm</p>\n<p>-Calço Cônico 15mm</p>\n<p>-Trava para carretel 35mm</p>\n<p>O KIT ENROLADOR facilita a troca de linhas, a limpeza de linhas quando existe necessidade e o próprio preenchimento inicial do carretel. O mesmo foi desenvolvido para conseguir trabalhar com a maioria dos carretéis existentes no mercado, foi analisado os carretéis menores e os maiores padrões conforme Norma NBR 5314 ABNT. As distâncias que o KIT permite trabalhar entre as flanges são: distância mínima 10mm e distância máxima 125mm.</p>\n<p>O KIT ENROLADOR deve ser usado com cautela, existe o <a href=\"https://www.youtube.com/watch?v=JDEGXTCaCWc&amp;t=455s\" target=\"_blank\" title=\"Kit Enrolador\" rel=\"noopener noreferrer\">vídeo</a> explicativo mostrando os principais cuidados a serem tomados: O uso do KIT depende de uma parafusadeira, a mesma deve ter freio instantâneo pois assim qualquer problema o usuário solta o dedo e o sistema para de enrolar, controle de torque possibilitando o uso no menos torque possível e regulagem de velocidade instantânea no gatilho.</p>",
    "images": [
      "assets/img/shopify/kit_enrolador.jpg",
      "assets/img/shopify/kit-enrolador-natural.png",
      "assets/img/shopify/kit-enrolador-laranja-metalico.png"
    ],
    "video": "https://www.youtube.com/watch?v=JDEGXTCaCWc&t=455s",
    "specs": {
      "Material": "Alumínio anodizado",
      "Conteúdo": "6 Peças"
    },
    "section": "Montagem"
  },
  {
    "id": 57,
    "slug": "rotor-de-engate-rapido-v",
    "skuVariants": [{"opts": ["Micro — Pacote com 8 unidades"], "sku": "PA10600", "price": 17.74}, {"opts": ["Micro — Pacote com 30 unidades"], "sku": "PA10599", "price": 61.2}, {"opts": ["Pequeno — Pacote com 8 unidades"], "sku": "PA10210", "price": 10.5}, {"opts": ["Pequeno — Pacote com 30 unidades"], "sku": "PA10085", "price": 35.25}, {"opts": ["Médio — Pacote com 8 unidades"], "sku": "PA10211", "price": 10.5}, {"opts": ["Médio — Pacote com 30 unidades"], "sku": "PA10086", "price": 35.25}, {"opts": ["Grande — Pacote com 8 unidades"], "sku": "PA10212", "price": 10.5}, {"opts": ["Grande — Pacote com 30 unidades"], "sku": "PA10087", "price": 35.25}],
    "category": "Montagem",
    "name": "Rotor de Engate Rápido V",
    "price": "a partir de R$ 10,50",
    "img": "assets/img/shopify/rotor-micro-V-capa.png",
    "link": "https://chumbadas.com.br/products/rotor-de-engate-rapido-v?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Micro — Pacote com 8 unidades",
        "R$ 17,74"
      ],
      [
        "Micro — Pacote com 30 unidades",
        "R$ 61,20"
      ],
      [
        "Pequeno — Pacote com 8 unidades",
        "R$ 10,50"
      ],
      [
        "Pequeno — Pacote com 30 unidades",
        "R$ 35,25"
      ],
      [
        "Médio — Pacote com 8 unidades",
        "R$ 10,50"
      ],
      [
        "Médio — Pacote com 30 unidades",
        "R$ 35,25"
      ],
      [
        "Grande — Pacote com 8 unidades",
        "R$ 10,50"
      ],
      [
        "Grande — Pacote com 30 unidades",
        "R$ 35,25"
      ]
    ],
    "description": "<p>Rotor de Engate Rápido</p>\n<p>Micro - <span data-mce-fragment=\"1\">0,13 e 0,18</span></p>\n<p>P - Pernada 0,20 a 0,26</p>\n<p>M - Pernada 0,26 a 0,31</p>\n<p>G -Pernada 0,31 a 0,45</p>",
    "images": [
      "assets/img/shopify/rotor-micro-V-capa.png",
      "assets/img/shopify/rotor-de-engate-rapido.png",
      "assets/img/shopify/rotor-de-engate-rapido-P.png",
      "assets/img/shopify/rotor-de-engate-rapido-M.png",
      "assets/img/shopify/rotor-de-engate-rapido-G.png",
      "assets/img/shopify/rotor-8-unidades-P_5eaa43bf-aadb-4cd5-abaf-6465824d93f4.png",
      "assets/img/shopify/rotor-8-unidades-M_ebf32d64-0161-413e-8330-bc93b28e86f0.png",
      "assets/img/shopify/rotor-8-unidades-G_8240a593-c0bc-4189-a7b5-033282bd5c76.png",
      "assets/img/shopify/dedo.png",
      "assets/img/shopify/emba-8.png",
      "assets/img/shopify/emba-30.png",
      "assets/img/shopify/quadriculado.png",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/rotor-micro-V-capa.png?v=1725025691",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-de-engate-rapido.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-de-engate-rapido-P.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-de-engate-rapido-M.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-de-engate-rapido-G.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-8-unidades-P_5eaa43bf-aadb-4cd5-abaf-6465824d93f4.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-8-unidades-M_ebf32d64-0161-413e-8330-bc93b28e86f0.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-8-unidades-G_8240a593-c0bc-4189-a7b5-033282bd5c76.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/dedo.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/emba-8.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/emba-30.png?v=1725025693",
      "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/quadriculado.png?v=1725025693"
    ],
    "video": "",
    "specs": {
      "Material": "Aço inox de alta tração",
      "Tamanhos": "Micro (Pernada 0,13 a 0,18mm) | P (0,20 a 0,26mm) | M (0,26 a 0,31mm) | G (0,31 a 0,45mm)",
      "Função": "Engate ultra rápido e livre rotação para pernadas de chicotes de pesca",
      "Embalagens": "Pacotes com 8 ou 30 unidades em todos os tamanhos: Micro, Pequeno, Médio e Grande"
    },
    "section": "Montagem",
    "variantImageMap": {
      "Micro — Pacote com 8 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/emba-8.png?v=1725025693",
      "Micro — Pacote com 30 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/files/emba-30.png?v=1725025693",
      "Pequeno — Pacote com 8 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-8-unidades-P_5eaa43bf-aadb-4cd5-abaf-6465824d93f4.png?v=1725025693",
      "Pequeno — Pacote com 30 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-de-engate-rapido-P.png?v=1725025693",
      "Médio — Pacote com 8 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-8-unidades-M_ebf32d64-0161-413e-8330-bc93b28e86f0.png?v=1725025693",
      "Médio — Pacote com 30 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-de-engate-rapido-M.png?v=1725025693",
      "Grande — Pacote com 8 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-8-unidades-G_8240a593-c0bc-4189-a7b5-033282bd5c76.png?v=1725025693",
      "Grande — Pacote com 30 unidades": "https://cdn.shopify.com/s/files/1/0454/5845/6736/products/rotor-de-engate-rapido-G.png?v=1725025693"
    }
  },
  {
    "id": 67,
    "slug": "destorcedores",
    "skuVariants": [{"opts": ["6kg / 7mm / 14 un"], "sku": "PA10305", "price": 10.71}, {"opts": ["24kg / 9mm / 10 un"], "sku": "D1409024014", "price": 9.26}, {"opts": ["35kg / 12mm / 10 un"], "sku": "PA10306", "price": 10.39}, {"opts": ["55kg / 14mm / 10 un"], "sku": "PA12956", "price": 10.51}, {"opts": ["30kg / 15mm / 10 un"], "sku": "PA10307", "price": 12.63}, {"opts": ["40kg / 18mm / 10 un"], "sku": "D1418040010", "price": 13.76}, {"opts": ["88kg / 20mm / 10 un"], "sku": "D1420088010", "price": 14.89}, {"opts": ["80kg / 24mm / 5 un"], "sku": "PA10308", "price": 8.66}],
    "section": "Montagem",
    "category": "Montagem",
    "name": "Destorcedores",
    "price": "a partir de R$ 8,66",
    "img": "assets/img/shopify/Destorcedor-capa.png",
    "link": "https://chumbadas.com.br/products/destorcedor?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "6kg / 7mm / 14 un",
        "R$ 10,71"
      ],
      [
        "24kg / 9mm / 10 un",
        "R$ 9,26"
      ],
      [
        "35kg / 12mm / 10 un",
        "R$ 10,39"
      ],
      [
        "55kg / 14mm / 10 un",
        "R$ 10,51"
      ],
      [
        "30kg / 15mm / 10 un",
        "R$ 12,63"
      ],
      [
        "40kg / 18mm / 10 un",
        "R$ 13,76"
      ],
      [
        "88kg / 20mm / 10 un",
        "R$ 14,89"
      ],
      [
        "80kg / 24mm / 5 un",
        "R$ 8,66"
      ]
    ],
    "variantImageMap": {
      "6kg / 7mm / 14 un": "assets/img/shopify/Embalagem-Destorcedor-7mm-frente_7d725e2c-c338-441b-a3bf-6d24d3ef9efd.jpg",
      "24kg / 9mm / 10 un": "assets/img/shopify/Destorcedor_54f6d99b-982a-4d68-b6ef-981613cc955b.jpg",
      "35kg / 12mm / 10 un": "assets/img/shopify/Embalagem-Destorcedor-11mm-frente_7a63ff66-1128-43fb-b0ed-218881a7b7a0.jpg",
      "55kg / 14mm / 10 un": "assets/img/shopify/Embalagem-Destorcedor-7mm-costas_851d4736-5ede-44da-a0e7-71992bb16625.jpg",
      "30kg / 15mm / 10 un": "assets/img/shopify/Embalagem-Destorcedor-11mm-frente_7a63ff66-1128-43fb-b0ed-218881a7b7a0.jpg",
      "40kg / 18mm / 10 un": "assets/img/shopify/Embalagem-Destorcedor-15mm-frente_cdef0adb-af66-48d7-9cba-d566d20e1d64.jpg",
      "88kg / 20mm / 10 un": "assets/img/shopify/Embalagem-Destorcedor-25mm-frente_d004420e-131f-4f4c-a953-bb0e8385bdaa.jpg"
    },
    "description": "<span>O Destorcedor para Pesca é um equipamento que foi desenvolvido para facilitar a prática de pesca. Ele é composto por um corpo principal feito de material resistente, como aço inoxidável, e por duas extremidades que se conectam a uma linha de pesca.</span><br><br><span>Sua principal função é evitar que a linha de pesca fique torcida, o que pode dificultar a captura de peixes e até mesmo causar danos à linha. Com o Destorcedor, a linha de pesca é mantida reta e livre de torções, o que aumenta a eficiência da pescaria.</span><br><br><span>O Destorcedor pode ser utilizado em diversas modalidades de pesca, como a pesca de água doce ou salgada, em rios, lagos ou no mar. Ele é de fácil utilização, bastando apenas conectá-lo à linha de pesca e deixar que ele faça o seu trabalho.</span><br><br><span>Além disso, o Destorcedor é um equipamento durável e resistente, capaz de suportar as condições mais adversas de pesca. Seu design compacto e leve permite que ele seja facilmente transportado na caixa de pesca, tornando-se um acessório indispensável para todo pescador.</span><br><br><span>Temos 8 tamanhos disponíveis que irão atender a diversas modalidades de pesca:</span><br><span>Destorcedor 7mm = 6Kg de capacidade</span><br><span>Destorcedor 9mm = 24Kg de capacidade</span><br><span>Destorcedor 12mm = 35Kg de capacidade</span><br><span>Destorcedor 14mm = 55Kg de capacidade</span><br><span>Destorcedor 15mm = 30Kg de capacidade</span><br><span>Destorcedor 18mm = 40Kg de capacidade</span><br><span>Destorcedor 20mm = 88Kg de capacidade</span><br><span>Destorcedor 24mm = 80Kg de capacidade</span>",
    "images": [
      "assets/img/shopify/Destorcedor-capa.png",
      "assets/img/shopify/Destorcedor_54f6d99b-982a-4d68-b6ef-981613cc955b.jpg",
      "assets/img/shopify/Embalagem-Destorcedor-7mm-frente_7d725e2c-c338-441b-a3bf-6d24d3ef9efd.jpg",
      "assets/img/shopify/Embalagem-Destorcedor-7mm-costas_851d4736-5ede-44da-a0e7-71992bb16625.jpg",
      "assets/img/shopify/Embalagem-Destorcedor-11mm-frente_7a63ff66-1128-43fb-b0ed-218881a7b7a0.jpg",
      "assets/img/shopify/Embalagem-Destorcedor-15mm-frente_cdef0adb-af66-48d7-9cba-d566d20e1d64.jpg",
      "assets/img/shopify/Embalagem-Destorcedor-25mm-frente_d004420e-131f-4f4c-a953-bb0e8385bdaa.jpg"
    ],
    "video": "assets/video/shopify/f24631a07cd749d8ab917d74fb026519.mp4",
    "specs": {
      "Material": "Aço Inoxidável de alta resistência",
      "Capacidades": "7mm (6Kg) | 9mm (24Kg) | 12mm (35Kg) | 14mm (55Kg) | 15mm (30Kg) | 18mm (40Kg) | 20mm (88Kg) | 24mm (80Kg)",
      "Função": "Evitar a torção da linha de pesca, garantindo melhor sensibilidade e durabilidade",
      "Indicação": "Montagem de chicotes, líderes e pescaria de praia, rio e mar"
    }
  },
  {
    "id": 68,
    "slug": "destorcedor-triplo",
    "skuVariants": [{"opts": ["16kg 19mm (10unid)"], "sku": "PA10432", "price": 17.18}, {"opts": ["37kg 23mm (8unid)"], "sku": "PA10433", "price": 17.73}, {"opts": ["27kg 28mm (6unid)"], "sku": "PA10434", "price": 35.33}, {"opts": ["48kg 31mm (6unid)"], "sku": "IPA10078", "price": 26.79}, {"opts": ["35kg 33mm (6unid)"], "sku": "PA10435", "price": 30.07}, {"opts": ["60kg 36mm (6unid)"], "sku": "D1536060006", "price": 34.99}],
    "category": "Montagem",
    "name": "Destorcedor Triplo",
    "price": "a partir de R$ 17,18",
    "img": "assets/img/shopify/destorcedor-triplo-capa.png",
    "link": "https://chumbadas.com.br/products/kit-destorcedor-triplo?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "16kg 19mm (10unid)",
        "R$ 17,18"
      ],
      [
        "37kg 23mm (8unid)",
        "R$ 17,73"
      ],
      [
        "27kg 28mm (6unid)",
        "R$ 35,33"
      ],
      [
        "48kg 31mm (6unid)",
        "R$ 26,79"
      ],
      [
        "35kg 33mm (6unid)",
        "R$ 30,07"
      ],
      [
        "60kg 36mm (6unid)",
        "R$ 34,99"
      ]
    ],
    "variantImageMap": {
      "16kg 19mm (10unid)": "assets/img/shopify/destorcedor-triplo-19mm_9443e4fb-981e-4eb6-95d3-19d73f22d3e9.png",
      "37kg 23mm (8unid)": "assets/img/shopify/destorcedor-triplo-23mm_077c725c-c087-44f0-9a03-95a9d69b8340.png",
      "27kg 28mm (6unid)": "assets/img/shopify/destorcedor-triplo-28mm_79eab599-5db1-4d34-9966-3cb67d55f179.png",
      "48kg 31mm (6unid)": "assets/img/shopify/destorcedor-triplo-15mm_e9fd3333-5e84-4c73-886f-0e17e084bdab.png",
      "35kg 33mm (6unid)": "assets/img/shopify/destorcedor-triplo-33mm_2c02312c-5551-4f54-a261-576b699bf92d.png",
      "60kg 36mm (6unid)": "assets/img/shopify/destorcedor-triplo-19mm-costas.png"
    },
    "description": "O Girador Triplo é um equipamento de pesca especialmente projetado para a captura eficaz de peixes como piapara e piauçu. Sua engenhosa concepção permite uma abordagem versátil e altamente sensível para pescarias de espera, atendendo às necessidades tanto dos pescadores experientes como dos iniciantes.<br><br>Este produto apresenta uma configuração inteligente que amplia as chances de sucesso na pesca. O Girador Triplo é utilizado amarrando-se a pernada com anzol no mesmo sentido da linha da carretilha, enquanto a argola perpendicular às linhas é conectada a uma chumbada bola com olhal ou outra qualquer. Isso resulta em um sistema altamente sensível, no qual a sensação de peso da chumbada é minimizada, uma vez que a linha irá ficar desencostada do fundo do local de pesca impedindo que o peixe perceba qualquer resistência indesejada. Essa característica se revela fundamental para evitar que o peixe sinta o peso da chumbada e seja afastado antes de consumir a isca.<br><br>Além disso, o Girador Triplo oferece múltiplas possibilidades de aplicação. Ele pode ser empregado tanto em pescarias de espera, como nas margens de rios e lagos, quanto em pescarias de praia, proporcionando uma excelente experiência de pesca. A capacidade de adaptar o Girador Triplo ao sistema down shot com iscas artificiais amplia ainda mais sua utilidade, demonstrando sua versatilidade em diferentes cenários de pesca.<br><br>Em resumo, o Girador Triplo é um acessório muito bom que aprimora a abordagem de pesca, permitindo uma configuração sensível e discreta para a captura de peixes. Com sua capacidade de minimizar a sensação de peso da chumbada e sua adaptabilidade a diversas técnicas de pesca, esse produto se torna um aliado indispensável para pescadores que buscam maximizar seu sucesso nas aventuras de pesca.",
    "images": [
      "assets/img/shopify/destorcedor-triplo-capa.png",
      "assets/img/shopify/destorcedor-triplo-15mm-frente.png",
      "assets/img/shopify/destorcedor-triplo-15mm-costas.png",
      "assets/img/shopify/destorcedor-triplo-15mm_e9fd3333-5e84-4c73-886f-0e17e084bdab.png",
      "assets/img/shopify/destorcedor-triplo-19mm-frente.png",
      "assets/img/shopify/destorcedor-triplo-19mm-costas.png",
      "assets/img/shopify/destorcedor-triplo-19mm_9443e4fb-981e-4eb6-95d3-19d73f22d3e9.png",
      "assets/img/shopify/destorcedor-triplo-23mm_077c725c-c087-44f0-9a03-95a9d69b8340.png",
      "assets/img/shopify/destorcedor-triplo-28mm_79eab599-5db1-4d34-9966-3cb67d55f179.png",
      "assets/img/shopify/destorcedor-triplo-33mm_2c02312c-5551-4f54-a261-576b699bf92d.png"
    ],
    "video": "assets/video/shopify/f24631a07cd749d8ab917d74fb026519.mp4",
    "specs": {
      "Material": "Aço Inoxidável reforçado",
      "Capacidades (testadas)": "19mm (16kg) | 23mm (37kg) | 28mm (27kg) | 31mm (48kg) | 33mm (35kg) | 36mm (60kg)",
      "Função": "Evitar a torção de linhas em montagens do tipo Down Shot ou esperas",
      "Indicação": "Pescarias de espera de peixes ariscos (como piapara e piauçu) e pesca de praia. O modelo 23mm também é usado em boia pino e boia cevadeira."
    },
    "section": "Montagem"
  },
  {
    "id": 69,
    "slug": "snap-single",
    "skuVariants": [{"opts": ["8mm - 10kg - 8 unidades"], "sku": "PA10295", "price": 5.95}, {"opts": ["13mm - 34kg - 8 unidades"], "sku": "PA10296", "price": 6.85}, {"opts": ["18mm - 50kg - 8 unidades"], "sku": "PA10297", "price": 7.75}, {"opts": ["20mm - 75kg - 8 unidades"], "sku": "620720075008", "price": 8.2}, {"opts": ["22mm - 100kg - 8 unidades"], "sku": "620722100008", "price": 8.65}, {"opts": ["29mm - 60kg - 8 unidades"], "sku": "620729060008", "price": 10.45}, {"opts": ["34mm - 80kg - 8 unidades"], "sku": "620734080008", "price": 12.29}],
    "category": "Montagem",
    "name": "Snap Single",
    "price": "a partir de R$ 5,95",
    "img": "assets/img/shopify/Snap-Single-19mm-35kg_a69e9534-c0b1-46b7-bc72-b1fb2af9b7f7.png",
    "link": "https://chumbadas.com.br/products/snap-single?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "8mm - 10kg - 8 unidades",
        "R$ 5,95"
      ],
      [
        "13mm - 34kg - 8 unidades",
        "R$ 6,85"
      ],
      [
        "18mm - 50kg - 8 unidades",
        "R$ 7,75"
      ],
      [
        "20mm - 75kg - 8 unidades",
        "R$ 8,20"
      ],
      [
        "22mm - 100kg - 8 unidades",
        "R$ 8,65"
      ],
      [
        "29mm - 60kg - 8 unidades",
        "R$ 10,45"
      ],
      [
        "34mm - 80kg - 8 unidades",
        "R$ 12,29"
      ]
    ],
    "variantImageMap": {
      "8mm - 10kg - 8 unidades": "assets/img/shopify/Snap-Single-8mm-4kg-un_07f8d7fb-b8fb-436c-8db3-787cb7a1020f.png",
      "13mm - 34kg - 8 unidades": "assets/img/shopify/Snap-Single-13mm-un_463d89cf-d68e-4935-8c19-8b3f9fb6df81.png",
      "18mm - 50kg - 8 unidades": "assets/img/shopify/Snap-Single-19mm-35kg_a69e9534-c0b1-46b7-bc72-b1fb2af9b7f7.png"
    },
    "description": "<p>Snap Single - Snap reforçado e compacto, troque os acessórios de sua pesca de forma rápida e prática com o novo Snap Single.</p>\n<p>Contém: 8 unidades</p>",
    "images": [
      "assets/img/shopify/Snap-Single-19mm-35kg_a69e9534-c0b1-46b7-bc72-b1fb2af9b7f7.png",
      "assets/img/shopify/Snap-Single-13mm-un_463d89cf-d68e-4935-8c19-8b3f9fb6df81.png",
      "assets/img/shopify/Snap-Single-8mm-4kg-un_07f8d7fb-b8fb-436c-8db3-787cb7a1020f.png"
    ],
    "video": "",
    "specs": {
      "Material": "Aço inoxidável de alta resistência",
      "Conteúdo": "Um pacote",
      "Função": "Troca rápida e prática de chicotes, líderes ou chumbadas",
      "Diferencial": "Design compacto e reforçado de abertura única"
    },
    "section": "Montagem"
  },
  {
    "id": 70,
    "slug": "snap-double",
    "skuVariants": [{"opts": ["12mm - 13kg - 8 unidades"], "sku": "PA10302", "price": 5.95}, {"opts": ["18mm - 28kg - 8 unidades"], "sku": "PA10301", "price": 7.75}, {"opts": ["21mm - 43kg - 8 unidades"], "sku": "6207210438", "price": 8.65}, {"opts": ["24mm - 56kg - 8 unidades"], "sku": "PA10300", "price": 9.55}, {"opts": ["25mm - 65kg - 8 unidades"], "sku": "6207250658", "price": 9.55}, {"opts": ["29mm - 68kg - 8 unidades"], "sku": "6207290688", "price": 9.55}, {"opts": ["35mm - 110kg - 8 unidades"], "sku": "6207351108", "price": 11.35}],
    "category": "Montagem",
    "name": "Snap Double",
    "price": "a partir de R$ 5,95",
    "img": "assets/img/shopify/Snap-Double-24mm-1-un_fbe828d6-89b4-4a42-ad78-6f5f022f47e9.png",
    "link": "https://chumbadas.com.br/products/snap-double?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "12mm - 13kg - 8 unidades",
        "R$ 5,95"
      ],
      [
        "18mm - 28kg - 8 unidades",
        "R$ 7,75"
      ],
      [
        "21mm - 43kg - 8 unidades",
        "R$ 8,65"
      ],
      [
        "24mm - 56kg - 8 unidades",
        "R$ 9,55"
      ],
      [
        "25mm - 65kg - 8 unidades",
        "R$ 9,55"
      ],
      [
        "29mm - 68kg - 8 unidades",
        "R$ 9,55"
      ],
      [
        "35mm - 110kg - 8 unidades",
        "R$ 11,35"
      ]
    ],
    "variantImageMap": {
      "12mm - 13kg - 8 unidades": "assets/img/shopify/Snap-Double-12mm-1-un_73d8bebd-5016-4f1e-b2ce-d3faa34313b2.png",
      "18mm - 28kg - 8 unidades": "assets/img/shopify/Snap-Double-17mm-1-un_0bd78efc-05f3-4294-86f2-7249fde20eeb.png",
      "21mm - 43kg - 8 unidades": "assets/img/shopify/Snap-Double-12mm-1-un_73d8bebd-5016-4f1e-b2ce-d3faa34313b2.png",
      "24mm - 56kg - 8 unidades": "assets/img/shopify/Snap-Double-24mm-1-un_fbe828d6-89b4-4a42-ad78-6f5f022f47e9.png"
    },
    "description": "<p>Snap Double - Snap extremamente versátil, troque os acessórios de sua pesca de forma rápida e prática, seu formato único contém duas aberturas evitando a necessidade de corte de linha.</p>\n<p>Contém: 8 unidades</p>",
    "images": [
      "assets/img/shopify/Snap-Double-24mm-1-un_fbe828d6-89b4-4a42-ad78-6f5f022f47e9.png",
      "assets/img/shopify/Snap-Double-17mm-1-un_0bd78efc-05f3-4294-86f2-7249fde20eeb.png",
      "assets/img/shopify/Snap-Double-12mm-1-un_73d8bebd-5016-4f1e-b2ce-d3faa34313b2.png"
    ],
    "video": "",
    "specs": {
      "Material": "Aço inoxidável de alta resistência",
      "Conteúdo": "Um pacote",
      "Função": "Troca rápida e prática de acessórios sem a necessidade de cortar a linha",
      "Diferencial": "Formato único com duas aberturas independentes"
    },
    "section": "Montagem"
  },
  {
    "id": 71,
    "slug": "snap-gota",
    "skuVariants": [{"opts": ["7mm - 8kg - 10 unidades"], "sku": "IPA10307", "price": 9.27}, {"opts": ["7,5mm - 10kg - 10 unidades"], "sku": "620707010010", "price": 9.27}, {"opts": ["9mm - 19kg - 10 unidades"], "sku": "PA10303", "price": 10.27}, {"opts": ["12mm - 35kg - 10 unidades"], "sku": "IPA10079", "price": 10.27}, {"opts": ["14mm - 30kg - 10 unidades"], "sku": "PA10304", "price": 10.27}, {"opts": ["17mm - 50kg - 10 unidades"], "sku": "IPA10080", "price": 10.27}, {"opts": ["20mm - 65kg - 10 unidades"], "sku": "IPA10081", "price": 11.27}],
    "category": "Montagem",
    "name": "Snap Gota",
    "price": "a partir de R$ 9,27",
    "img": "assets/img/shopify/gota-capa_1.png",
    "link": "https://chumbadas.com.br/products/snap-gota?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "7mm - 8kg - 10 unidades",
        "R$ 9,27"
      ],
      [
        "7,5mm - 10kg - 10 unidades",
        "R$ 9,27"
      ],
      [
        "9mm - 19kg - 10 unidades",
        "R$ 10,27"
      ],
      [
        "12mm - 35kg - 10 unidades",
        "R$ 10,27"
      ],
      [
        "14mm - 30kg - 10 unidades",
        "R$ 10,27"
      ],
      [
        "17mm - 50kg - 10 unidades",
        "R$ 10,27"
      ],
      [
        "20mm - 65kg - 10 unidades",
        "R$ 11,27"
      ]
    ],
    "variantImageMap": {
      "7mm - 8kg - 10 unidades": "assets/img/shopify/gota-capa_1.png",
      "7,5mm - 10kg - 10 unidades": "assets/img/shopify/Snap-Gota-14mm-40kg.png",
      "9mm - 19kg - 10 unidades": "assets/img/shopify/Snap-gota-caneta-14mm.png",
      "12mm - 35kg - 10 unidades": "assets/img/shopify/Snap-gota-caneta-9mm.png"
    },
    "description": "<p>Snap Chumbada e Cobre Nó a união perfeita entre praticidade e segurança, o Snap Chumbada possui uma ponta arredondada facilitando o movimento entre a Chumbada e o chicote de pesca.</p>",
    "images": [
      "assets/img/shopify/snap-gota.png",
      "assets/img/shopify/gota-capa_1.png",
      "assets/img/shopify/Snap-Gota-14mm-40kg.png",
      "assets/img/shopify/Snap-gota-caneta-14mm.png",
      "assets/img/shopify/Snap-gota-caneta-9mm.png"
    ],
    "video": "",
    "specs": {
      "Material": "Aço inoxidável de alta resistência",
      "Conteúdo": "Um pacote",
      "Função": "Conexão de chumbadas no chicote com livre articulação",
      "Diferencial": "Ponta arredondada em gota que facilita o movimento"
    },
    "swatches": [],
    "section": "Montagem"
  },
  {
    "id": 72,
    "slug": "snap-frances",
    "skuVariants": [{"opts": ["34mm - 39kg - 8 unidades"], "sku": "PA10400", "price": 11.09}, {"opts": ["30mm - 30kg - 8 unidades"], "sku": "PA10399", "price": 9.82}, {"opts": ["24mm - 20kg - 8 unidades"], "sku": "PA10398", "price": 10.27}, {"opts": ["21mm - 14kg - 10 unidades"], "sku": "PA11956", "price": 9.32}, {"opts": ["17mm - 12kg - 10 unidades"], "sku": "PA11955", "price": 10.39}, {"opts": ["14mm - 10kg - 10 unidades"], "sku": "PA11954", "price": 9.26}, {"opts": ["10mm - 5kg - 10 unidades"], "sku": "PA10394", "price": 7.75}],
    "category": "Montagem",
    "name": "Snap Francês",
    "price": "a partir de R$ 7,75",
    "img": "assets/img/shopify/Snap-Frances-35mm-frente.jpg",
    "link": "https://chumbadas.com.br/products/kit-snap-frances?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "10mm - 5kg - 10 unidades",
        "R$ 7,75"
      ],
      [
        "14mm - 10kg - 10 unidades",
        "R$ 9,26"
      ],
      [
        "17mm - 12kg - 10 unidades",
        "R$ 10,39"
      ],
      [
        "21mm - 14kg - 10 unidades",
        "R$ 9,32"
      ],
      [
        "24mm - 20kg - 8 unidades",
        "R$ 10,27"
      ],
      [
        "30mm - 30kg - 8 unidades",
        "R$ 9,82"
      ],
      [
        "34mm - 39kg - 8 unidades",
        "R$ 11,09"
      ]
    ],
    "variantImageMap": {
      "10mm - 5kg - 10 unidades": "assets/img/shopify/Snap-Frances-10mm-frente.jpg",
      "14mm - 10kg - 10 unidades": "assets/img/shopify/Snap-Frances-15mm-frente.jpg",
      "17mm - 12kg - 10 unidades": "assets/img/shopify/Snap-Frances-18mm-frente.jpg",
      "21mm - 14kg - 10 unidades": "assets/img/shopify/Snap-Frances-20mm-frente.jpg",
      "24mm - 20kg - 8 unidades": "assets/img/shopify/Snap-Frances-25mm-frente.jpg",
      "30mm - 30kg - 8 unidades": "assets/img/shopify/Snap-Frances-30mm-frente.jpg",
      "34mm - 39kg - 8 unidades": "assets/img/shopify/Snap-Frances-35mm-frente.jpg"
    },
    "description": "Snap Frances<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Apresentamos o novo Snap Frances da Chumbada Oficial, desenvolvido atendendo a pedidos específicos de pescadores experientes. Este snap resistente e prático foi projetado para facilitar a troca rápida e eficiente de chicotes, líderes, arranques e qualquer outro sistema de pesca.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Com uma grande variedade de tamanhos disponíveis, o Snap Frances pode ser adaptado às necessidades individuais de cada pescador. Além disso, oferecemos diferentes capacidades de tração, garantindo que você possa confiar na resistência do snap durante suas pescarias.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">É importante destacar que a eficiência do Snap Frances aumenta ainda mais quando combinado com o Cobrenó da Chumbada Oficial. O Cobrenó é um acessório complementar que proporciona uma conexão ainda mais segura entre o snap e o sistema de pesca, evitando falhas e garantindo a estabilidade durante a captura.",
    "images": [
      "assets/img/shopify/Snap-Frances-35mm-frente.jpg",
      "assets/img/shopify/Snap-Frances-30mm-frente.jpg",
      "assets/img/shopify/Snap-Frances-25mm-frente.jpg",
      "assets/img/shopify/Snap-Frances-20mm-frente.jpg",
      "assets/img/shopify/Snap-Frances-18mm-frente.jpg",
      "assets/img/shopify/Snap-Frances-15mm-frente.jpg",
      "assets/img/shopify/Snap-Frances-10mm-frente.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Aço inoxidável de alta resistência",
      "Conteúdo": "Um pacote",
      "Função": "Troca ultra rápida de chicotes, líderes e montagens",
      "Indicação": "Pescarias dinâmicas de praia ou costão (potencializado em conjunto com o Cobrenó)"
    },
    "section": "Montagem"
  },
  {
    "id": 73,
    "slug": "chicotes-montados-3-unidades",
    "skuVariants": [{"opts": ["Beira - Modelo 13"], "sku": "PA10264", "price": 28.6}, {"opts": ["Beira - Modelo 14"], "sku": "PA10265", "price": 28.6}, {"opts": ["Meia Água - Modelo 9"], "sku": "PA10260", "price": 28.6}, {"opts": ["Meia Água - Modelo 10"], "sku": "PA10261", "price": 28.6}, {"opts": ["Meia Água - Modelo 11"], "sku": "PA10262", "price": 28.6}, {"opts": ["Meia Água - Modelo 12"], "sku": "PA10263", "price": 28.6}, {"opts": ["Fundo 1,30m - Modelo 1"], "sku": "PA10227", "price": 28.6}, {"opts": ["Fundo 1,30m - Modelo 2"], "sku": "PA10253", "price": 28.6}, {"opts": ["Fundo 1,30m - Modelo 3"], "sku": "PA10254", "price": 28.6}, {"opts": ["Fundo 1,30m - Modelo 4"], "sku": "PA10255", "price": 28.6}, {"opts": ["Fundo 1,30m - Modelo 17"], "sku": "PA10268", "price": 28.6}, {"opts": ["Fundo 1,30m - Modelo 18"], "sku": "PA10269", "price": 28.6}, {"opts": ["Fundo 1,80m - Modelo 5"], "sku": "PA10256", "price": 28.6}, {"opts": ["Fundo 1,80m - Modelo 6"], "sku": "PA10257", "price": 28.6}, {"opts": ["Fundo 1,80m - Modelo 7"], "sku": "PA10258", "price": 28.6}, {"opts": ["Fundo 1,80m - Modelo 8"], "sku": "PA10259", "price": 28.6}, {"opts": ["Fundo 1,80m - Modelo 15"], "sku": "PA10266", "price": 28.6}, {"opts": ["Fundo 1,80m - Modelo 16"], "sku": "PA10267", "price": 28.6}, {"opts": ["Finesse 85cm - Rotor Micro V"], "sku": "PA11431", "price": 33.8}],
    "category": "Montagem",
    "name": "Chicotes Montados (3 unidades)",
    "price": "a partir de R$ 28,60",
    "img": "assets/img/shopify/fundo-capa.webp",
    "link": "https://chumbadas.com.br/collections/chicotes-montados",
    "vars": [
      [
        "Beira - Modelo 13",
        "R$ 28,60"
      ],
      [
        "Beira - Modelo 14",
        "R$ 28,60"
      ],
      [
        "Meia Água - Modelo 9",
        "R$ 28,60"
      ],
      [
        "Meia Água - Modelo 10",
        "R$ 28,60"
      ],
      [
        "Meia Água - Modelo 11",
        "R$ 28,60"
      ],
      [
        "Meia Água - Modelo 12",
        "R$ 28,60"
      ],
      [
        "Fundo 1,30m - Modelo 1",
        "R$ 28,60"
      ],
      [
        "Fundo 1,30m - Modelo 2",
        "R$ 28,60"
      ],
      [
        "Fundo 1,30m - Modelo 3",
        "R$ 28,60"
      ],
      [
        "Fundo 1,30m - Modelo 4",
        "R$ 28,60"
      ],
      [
        "Fundo 1,30m - Modelo 17",
        "R$ 28,60"
      ],
      [
        "Fundo 1,30m - Modelo 18",
        "R$ 28,60"
      ],
      [
        "Fundo 1,80m - Modelo 5",
        "R$ 28,60"
      ],
      [
        "Fundo 1,80m - Modelo 6",
        "R$ 28,60"
      ],
      [
        "Fundo 1,80m - Modelo 7",
        "R$ 28,60"
      ],
      [
        "Fundo 1,80m - Modelo 8",
        "R$ 28,60"
      ],
      [
        "Fundo 1,80m - Modelo 15",
        "R$ 28,60"
      ],
      [
        "Fundo 1,80m - Modelo 16",
        "R$ 28,60"
      ],
      [
        "Finesse 85cm - Rotor Micro V",
        "R$ 33,80"
      ]
    ],
    "description": "<p>Este produto contém 30 canais superiores e 30 canais inferiores. Nele é possível acomodar pernadas (anzóis empatados), chicotes com pernadas. A vantagem do porta pernada e chicote é que o mesmo causa menos memória nas linhas usadas por mantê-las esticadas, outra vantagem é seu formato plano comprido que ocupa pouco espaço em sua caixa de pesca.</p>\n<p>Medida: 32 x 8,5 cm</p>",
    "images": [
      "assets/img/shopify/capa-beira_p.jpg",
      "assets/img/shopify/modelo-13.png",
      "assets/img/shopify/modelo-14.png",
      "assets/img/shopify/meia-agua-capa.webp",
      "assets/img/shopify/modelo-09.png",
      "assets/img/shopify/modelo-10.png",
      "assets/img/shopify/modelo-11.png",
      "assets/img/shopify/modelo-12.png",
      "assets/img/shopify/fundo-capa.webp",
      "assets/img/shopify/modelo-01.png",
      "assets/img/shopify/modelo-02.png",
      "assets/img/shopify/modelo-03.png",
      "assets/img/shopify/modelo-04.png",
      "assets/img/shopify/modelo-17.png",
      "assets/img/shopify/modelo-18.png",
      "assets/img/shopify/fundo-capa-180.webp",
      "assets/img/shopify/modelo-05.png",
      "assets/img/shopify/modelo-06.png",
      "assets/img/shopify/modelo-07.png",
      "assets/img/shopify/modelo-08.png",
      "assets/img/shopify/modelo-15.png",
      "assets/img/shopify/modelo-16.png",
      "assets/img/shopify/chicote-finesse-capa.webp",
      "assets/img/shopify/chicote-finesse.png"
    ],
    "video": "",
    "specs": {
      "Comprimento/Medida": "8,5 CM",
      "Dimensões": "32X8,5CM",
      "Capacidade": "60 Canais (30 Sup. / 30 Inf.)",
      "Indicação": "Acomodar pernadas (anzóis empatados)"
    },
    "section": "Montagem"
  },
  {
    "id": 34,
    "slug": "regua-cantoneira",
    "skuVariants": [{"opts": ["Completa 50cm - Preto"], "sku": "PA10031", "price": 16.79}, {"opts": ["Completa 100cm - Azul"], "sku": "PA10032", "price": 24.75}, {"opts": ["Somente a Cantoneira - Azul"], "sku": "PSA0021", "price": 5.49}, {"opts": ["Somente a Cantoneira - Preto"], "sku": "PSA0022", "price": 5.49}],
    "category": "Medição",
    "name": "Régua Cantoneira",
    "price": "R$ 16,79",
    "img": "assets/img/shopify/Sem-Titulo-1_868592f8-fda6-44da-a423-eacee7dd80a2.png",
    "link": "https://chumbadas.com.br/products/regua-cantoneira?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Completa 50cm - Preto",
        "R$ 16,79"
      ],
      [
        "Completa 100cm - Azul",
        "R$ 24,75"
      ],
      [
        "Somente a Cantoneira - Azul",
        "R$ 5,49"
      ],
      [
        "Somente a Cantoneira - Preto",
        "R$ 5,49"
      ]
    ],
    "description": "Régua a prova d'agua com 15cm de largura, as medidas são extremamente precisas e aferidas individualmente.<br data-mce-fragment=\"1\">Cantoneira desenvolvida especialmente para essa finalidade, resistente, cantos arredondados e espessuras com raio para não ter problema no transporte, cola especial, a mesma não desgruda nem em contato com a água.",
    "images": [
      "assets/img/shopify/Sem-Titulo-1_868592f8-fda6-44da-a423-eacee7dd80a2.png",
      "assets/img/shopify/Regua-aberta.png",
      "assets/img/shopify/Regua-50cm.png",
      "assets/img/shopify/Regua-100cm.png",
      "assets/img/shopify/cantoneira_preta.jpg",
      "assets/img/shopify/cantoneira_azul.jpg"
    ],
    "video": "assets/video/shopify/regua-cantoneira-vinicius-braum.mp4",
    "specs": {
      "Material": "Cantoneira plástica especial resistente e adesivo de alta aderência",
      "Dimensões": "15cm de largura (Medidas extremamente precisas e aferidas individualmente)",
      "Diferenciais": "Cantos arredondados, raio antiqueda para transporte e cola à prova d'água"
    },
    "section": "Medição"
  },
  {
    "id": 27,
    "slug": "nano-pipe-borracha",
    "skuVariants": [{"opts": ["Verde"], "sku": "PA11654"}, {"opts": ["Preto"], "sku": "PA10064"}, {"opts": ["Vermelho"], "sku": "PA11439"}, {"opts": ["Roxo"], "sku": "PA11438"}, {"opts": ["Rosa"], "sku": "PA11437"}, {"opts": ["Laranja"], "sku": "PA11436"}, {"opts": ["Cinza"], "sku": "PA11435"}, {"opts": ["Branco"], "sku": "PA11434"}, {"opts": ["Amarelo"], "sku": "PA11432"}],
    "section": "Suportes",
    "category": "Suportes",
    "name": "Nano Pipe Borracha",
    "price": "R$ 11,00",
    "img": "assets/img/shopify/nano-pipe-capa.png",
    "link": "https://chumbadas.com.br/products/nano-pipe-borracha-cano-1?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Verde",
        "#22c55e"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Vermelho",
        "#dc2626"
      ],
      [
        "Roxo",
        "#7c3aed"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Cinza",
        "#94a3b8"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Amarelo",
        "#facc15"
      ]
    ],
    "description": "<p>Nano Pipe o seu novo suporte de borracha, feito para canos de 2 polegadas ou 50 milímetros ( cano branco para esgoto ).<br data-mce-fragment=\"1\"> A borracha é de extrema qualidade, não gruda e não trinca com o passar do tempo.<br data-mce-fragment=\"1\"> Este acessório irá lhe auxiliar na pesca, não machuca o molinete nem a vara, nele existem encaixes para saca anzol, iscador, tesoura, pano, chicotes e porta isca. <br data-mce-fragment=\"1\"> O Nano Pipe foi desenvolvido pela Chumbada Oficial após vários testes.<br data-mce-fragment=\"1\"> Ótimo custo benefício, adquira já o seu.</p>\n<p> </p>\n<p>*Acessórios não inclusos. Imagem meramente ilustrativa.</p>",
    "images": [
      "assets/img/shopify/nano-pipe-capa.png",
      "assets/img/shopify/Nano-Pipe-Amarelo.png",
      "assets/img/shopify/Nano-Pipe-branco.png",
      "assets/img/shopify/Nano-Pipe-cinza.png",
      "assets/img/shopify/Nano-Pipe-laranja.png",
      "assets/img/shopify/Nano-Pipe-Preto.png",
      "assets/img/shopify/Nano-Pipe-Rosa.png",
      "assets/img/shopify/Nano-Pipe-Roxo.png",
      "assets/img/shopify/Nano-Pipe-Verde.png",
      "assets/img/shopify/Nano-Pipe-Vermelho.png"
    ],
    "video": "",
    "specs": {
      "Material": "Borracha de alta qualidade (Não gruda e não trinca)",
      "Compatibilidade": "Canos de esgoto de 2 polegadas (50 milímetros)",
      "Funções": "Apoio seguro sem riscar, suportes para saca anzol, iscador, tesoura, pano e chicotes"
    }
  },
  {
    "id": 46,
    "slug": "suporte-de-vara-premium-completo",
    "skuVariants": [{"opts": ["1m", "Preto"], "sku": "PA10190", "price": 71}, {"opts": ["1,20m", "Preto"], "sku": "PA10194", "price": 79.89}, {"opts": ["1,35m", "Preto"], "sku": "PA10195", "price": 86.55}, {"opts": ["1,50m", "Preto"], "sku": "PA10196", "price": 93.24}, {"opts": ["1,20m", "Branco"], "sku": "PA11687", "price": 79.89}, {"opts": ["1,35m", "Branco"], "sku": "PA11697", "price": 86.55}, {"opts": ["1,50m", "Branco"], "sku": "PA11707", "price": 93.24}, {"opts": ["1m", "Branco"], "sku": "PA11677", "price": 71}, {"opts": ["Barra 1m", "Preto"], "sku": "PA10204", "price": 44.47}, {"opts": ["Barra 1m", "Branco"], "sku": "PA10204", "price": 44.47}, {"opts": ["Barra 1,20m", "Preto"], "sku": "PA10203", "price": 53.36}, {"opts": ["Barra 1,20m", "Branco"], "sku": "PA10203", "price": 53.36}, {"opts": ["Barra 1,35m", "Preto"], "sku": "PA10202", "price": 60.03}, {"opts": ["Barra 1,35m", "Branco"], "sku": "PA10202", "price": 60.03}, {"opts": ["Barra 1,50m", "Preto"], "sku": "PA10201", "price": 66.72}, {"opts": ["Barra 1,50m", "Branco"], "sku": "PA10201", "price": 66.72}, {"opts": ["Somente copo", "Preto"], "sku": "PA10197", "price": 14.04}, {"opts": ["Somente copo", "Branco"], "sku": "PA11667", "price": 14.04}, {"opts": ["Somente ferradura", "Preto"], "sku": "PA10198", "price": 12.48}, {"opts": ["Somente ferradura", "Branco"], "sku": "PA11657", "price": 12.48}],
    "section": "Suportes",
    "category": "Suportes",
    "name": "Suporte de Vara Premium Completo",
    "price": "R$ 71,00",
    "img": "assets/img/shopify/completo-capa.png",
    "link": "https://chumbadas.com.br/products/suporte-de-vara-calao?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "1m",
        "R$ 71,00"
      ],
      [
        "1,20m",
        "R$ 79,89"
      ],
      [
        "1,35m",
        "R$ 86,55"
      ],
      [
        "1,50m",
        "R$ 93,24"
      ],
      [
        "Somente copo",
        "R$ 14,04"
      ],
      [
        "Somente ferradura",
        "R$ 12,48"
      ],
      [
        "Barra 1m",
        "R$ 44,47"
      ],
      [
        "Barra 1,20m",
        "R$ 53,36"
      ],
      [
        "Barra 1,35m",
        "R$ 60,03"
      ],
      [
        "Barra 1,50m",
        "R$ 66,72"
      ]
    ],
    "swatches": [
      [
        "Preto",
        "#111827"
      ],
      [
        "Branco",
        "#ffffff"
      ]
    ],
    "description": "<p>Suporte de vara Chumbada Oficial - O Suporte de vara da Chumbada Oficial é fabricado com os melhores materiais disponíveis no mercado, o alumínio é o mais resistente da atualidade, a borracha foi especialmente desenvolvida para não se degradar nem em dias de sol forte e nem na chuva, unindo resistência e durabilidade.<br>O grande diferencial desse suporte é a proteção que o mesmo irá oferecer ao seu equipamento uma vez que a borracha é macia e não risca a vara como outros materiais mais rígidos.<br>O Suporte de vara da Chumbada Oficial foi testado e modificado durante meses por muitos pescadores conceituados no mercado até chegar ao nível atual de excelência. Seu design foi projetado para atender diversas situações de pesca podendo apoiar a vara de lado, deitada ou simplesmente de pé. Nos nossos testes reais, mesmo com ventos fortes o suporte atendeu todas as nossas expectativas.<br>Outro grande diferencial é o encaixe auxiliar na parte traseira da “ferradura” o mesmo permite apoiar a vara enquanto o pescador faz a iscagem ou a troca de chicotes com maior conforto, é possível também sacar o peixe com as mão livres.<br>O Suporte de vara da Chumbada Oficial possui um top de apoio do copo como sugestão porém é possível regular o mesmo em diversas alturas sob pressão sem parafusos ou travas evitando assim problemas futuros de reposição de peças.</p>",
    "images": [
      "assets/img/shopify/completo-capa.png",
      "assets/img/shopify/photo_4_2026-01-13_12-26-38.jpg",
      "assets/img/shopify/photo_3_2026-01-13_12-26-38.jpg",
      "assets/img/shopify/photo_1_2026-01-13_12-26-38.jpg",
      "assets/img/shopify/photo_2_2026-01-13_12-26-38.jpg",
      "assets/img/shopify/completo.png",
      "assets/img/shopify/ferradura.png",
      "assets/img/shopify/copo.png",
      "assets/img/shopify/completo-05_56905fe3-508c-49bb-b5da-bf44a8f539da.png",
      "assets/img/shopify/calao.png"
    ],
    "video": "assets/video/shopify/386269be8dba4c3ab290582221705070.mp4",
    "specs": {
      "Material": "Borracha premium",
      "Aplicação": "Pesca esportiva e de competição"
    }
  },
  {
    "id": 47,
    "slug": "suporte-de-vara-slim",
    "skuVariants": [{"opts": ["40cm", "Preto"], "sku": "PA11263", "price": 16.1}, {"opts": ["40cm", "Amarelo"], "sku": "PA11264", "price": 16.1}, {"opts": ["40cm", "Branco"], "sku": "PA11266", "price": 16.1}, {"opts": ["40cm", "Cinza"], "sku": "PA11267", "price": 16.1}, {"opts": ["40cm", "Rosa"], "sku": "PA11269", "price": 16.1}, {"opts": ["40cm", "Roxo"], "sku": "PA11270", "price": 16.1}, {"opts": ["40cm", "Vermelho"], "sku": "PA11271", "price": 16.1}, {"opts": ["40cm", "Verde"], "sku": "PA11651", "price": 16.1}, {"opts": ["60cm", "Preto"], "sku": "PA11272", "price": 19.55}, {"opts": ["60cm", "Amarelo"], "sku": "PA11273", "price": 19.55}, {"opts": ["60cm", "Branco"], "sku": "PA11275", "price": 19.55}, {"opts": ["60cm", "Cinza"], "sku": "PA11276", "price": 19.55}, {"opts": ["60cm", "Rosa"], "sku": "PA11278", "price": 19.55}, {"opts": ["60cm", "Roxo"], "sku": "PA11279", "price": 19.55}, {"opts": ["60cm", "Vermelho"], "sku": "PA11280", "price": 19.55}, {"opts": ["60cm", "Verde"], "sku": "PA11650", "price": 19.55}, {"opts": ["85cm", "Preto"], "sku": "PA11281", "price": 26.45}, {"opts": ["85cm", "Amarelo"], "sku": "PA11282", "price": 26.45}, {"opts": ["85cm", "Branco"], "sku": "PA11284", "price": 26.45}, {"opts": ["85cm", "Cinza"], "sku": "PA11285", "price": 26.45}, {"opts": ["85cm", "Rosa"], "sku": "PA11287", "price": 26.45}, {"opts": ["85cm", "Roxo"], "sku": "PA11288", "price": 26.45}, {"opts": ["85cm", "Vermelho"], "sku": "PA11289", "price": 26.45}, {"opts": ["85cm", "Verde"], "sku": "PA11649", "price": 26.45}, {"opts": ["1m", "Preto"], "sku": "PA11448", "price": 28.75}, {"opts": ["1m", "Amarelo"], "sku": "PA11447", "price": 28.75}, {"opts": ["1m", "Branco"], "sku": "PA11445", "price": 28.75}, {"opts": ["1m", "Cinza"], "sku": "PA11444", "price": 28.75}, {"opts": ["1m", "Rosa"], "sku": "PA11442", "price": 28.75}, {"opts": ["1m", "Roxo"], "sku": "PA11441", "price": 28.75}, {"opts": ["1m", "Vermelho"], "sku": "PA11440", "price": 28.75}, {"opts": ["1m", "Verde"], "sku": "PA11647", "price": 28.75}, {"opts": ["1,2m", "Preto"], "sku": "PA11457", "price": 33.35}, {"opts": ["1,2m", "Amarelo"], "sku": "PA11456", "price": 33.35}, {"opts": ["1,2m", "Branco"], "sku": "PA11454", "price": 33.35}, {"opts": ["1,2m", "Cinza"], "sku": "PA11453", "price": 33.35}, {"opts": ["1,2m", "Rosa"], "sku": "PA11451", "price": 33.35}, {"opts": ["1,2m", "Roxo"], "sku": "PA11450", "price": 33.35}, {"opts": ["1,2m", "Vermelho"], "sku": "PA11449", "price": 33.35}, {"opts": ["1,2m", "Verde"], "sku": "PA11648", "price": 33.35}],
    "category": "Suportes",
    "name": "Suporte de Vara Slim",
    "price": "R$ 16,10",
    "img": "assets/img/shopify/preto-40.jpg",
    "link": "https://chumbadas.com.br/products/suporte-de-vara-slim?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "40cm",
        "R$ 16,10"
      ],
      [
        "60cm",
        "R$ 19,55"
      ],
      [
        "85cm",
        "R$ 26,45"
      ],
      [
        "1m",
        "R$ 28,75"
      ],
      [
        "1,2m",
        "R$ 33,35"
      ]
    ],
    "swatches": [
      [
        "Preto",
        "#111827"
      ],
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Cinza",
        "#94a3b8"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Roxo",
        "#7c3aed"
      ],
      [
        "Vermelho",
        "#ef4444"
      ],
      [
        "Verde",
        "#22c55e"
      ]
    ],
    "description": "<p>O Suporte de Vara Slim da Chumbada Oficial é um produto inovador e prático, projetado especificamente para os entusiastas da pesca.</p>\n<p>Este novo modelo foi cuidadosamente desenvolvido com o objetivo de otimizar custos, oferecendo uma solução de alta qualidade a um preço acessível.</p>\n<p>Fabricado materiais de alta qualidade, o Suporte de Vara Slim da Chumbada Oficial é durável, resistente e muito leve sendo fácil de transporta-lo.</p>\n<p>O copo inferior do suporte não possui regulagem, mantendo-se em uma altura padrão que oferece estabilidade para a vara de pesca.</p>\n<p>Essa característica simplifica o uso e a montagem do suporte, proporcionando maior praticidade aos pescadores.</p>\n<p>É importante ressaltar que o Suporte de Vara Slim da Chumbada Oficial é vendido apenas como conjunto completo e não em peças separadas.</p>\n<p>O conjunto completo inclui todas as partes necessárias para o uso adequado do suporte, garantindo sua funcionalidade e desempenho ideais.</p>\n<p>Em resumo, o Suporte de Vara Slim da Chumbada Oficial é um produto de ótimo custo benefício prático, leve e com um belo design. Disponíveis nos tamanhos 40cm / 60cm / 85cm / 1m / 1,20m em várias cores.</p>",
    "images": [
      "assets/img/shopify/preto-40.jpg",
      "assets/img/shopify/photo_5_2026-01-13_11-58-58.jpg",
      "assets/img/shopify/photo_6_2026-01-13_11-58-58.jpg",
      "assets/img/shopify/photo_7_2026-01-13_11-58-58.jpg",
      "assets/img/shopify/amarelo-40.jpg",
      "assets/img/shopify/amarelo-60.jpg",
      "assets/img/shopify/amarelo-85.jpg",
      "assets/img/shopify/azul-40.jpg",
      "assets/img/shopify/azul-60.jpg",
      "assets/img/shopify/azul-85.jpg",
      "assets/img/shopify/azul-escuro-grande.png",
      "assets/img/shopify/azul-escuro-medio.png",
      "assets/img/shopify/Azul-escuro-pequeno.png",
      "assets/img/shopify/branco-45.jpg",
      "assets/img/shopify/branco-60.jpg",
      "assets/img/shopify/branco-85.jpg",
      "assets/img/shopify/branco-pequeno.png",
      "assets/img/shopify/cinza-40.jpg",
      "assets/img/shopify/cinza-60.jpg",
      "assets/img/shopify/cinza-85.jpg",
      "assets/img/shopify/preto-60.jpg",
      "assets/img/shopify/preto-85.jpg",
      "assets/img/shopify/preto-grande.png",
      "assets/img/shopify/preto-medio.png",
      "assets/img/shopify/preto-pequeno.png",
      "assets/img/shopify/rosa-40.jpg",
      "assets/img/shopify/rosa-60.jpg",
      "assets/img/shopify/rosa-85.jpg",
      "assets/img/shopify/rosa-grande.png",
      "assets/img/shopify/rosa-medio.png",
      "assets/img/shopify/rosa-pequeno.png",
      "assets/img/shopify/roxo-40.jpg",
      "assets/img/shopify/roxo-60.jpg",
      "assets/img/shopify/roxo-85.jpg",
      "assets/img/shopify/vermelho-40.jpg",
      "assets/img/shopify/vermelho-60.jpg",
      "assets/img/shopify/vermelho-85.jpg",
      "assets/img/shopify/verde-40.png",
      "assets/img/shopify/verde-60.png",
      "assets/img/shopify/verde-85.png",
      "assets/img/shopify/verde-1m.png",
      "assets/img/shopify/verde-1_20.png"
    ],
    "video": "assets/video/shopify/47f1a9c1b54d4381a82a3436e200e3c2.mp4",
    "specs": {
      "Material": "Estrutura em alumínio com peças em plástico premium",
      "Tamanhos Disponíveis": "40cm, 60cm, 85cm, 1m, 1,20m",
      "Cores Disponíveis": "Preto, Amarelo, Branco, Cinza, Rosa, Roxo, Vermelho, Verde"
    },
    "section": "Suportes"
  },
  {
    "id": 89,
    "slug": "suporte-de-vara-slim-em-borracha",
    "skuVariants": [{"opts": ["40cm"], "sku": "SV0704000", "price": 18.88}, {"opts": ["60cm"], "sku": "SV0706000", "price": 22.42}, {"opts": ["85cm"], "sku": "SV0708500", "price": 29.5}, {"opts": ["100cm"], "sku": "SV0710000", "price": 31.68}, {"opts": ["120cm"], "sku": "SV0712000", "price": 36.58}, {"opts": ["Apoio de Borracha (Reposição)"], "sku": "PInt2407", "price": 4}, {"opts": ["Copo de Borracha (Reposição)"], "sku": "PInt2406", "price": 5}],
    "category": "Suportes",
    "name": "Suporte de Vara Slim em Borracha",
    "price": "R$ 18,88",
    "img": "assets/img/shopify/suporte-vara-slim-borracha-40cm.jpg",
    "link": "https://chumbadas.com.br/products/suporte-de-vara-slim-em-borracha?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "40cm",
        "R$ 18,88"
      ],
      [
        "60cm",
        "R$ 22,42"
      ],
      [
        "85cm",
        "R$ 29,50"
      ],
      [
        "100cm",
        "R$ 31,68"
      ],
      [
        "120cm",
        "R$ 36,58"
      ],
      [
        "Apoio de Borracha (Reposição)",
        "R$ 4,00"
      ],
      [
        "Copo de Borracha (Reposição)",
        "R$ 5,00"
      ]
    ],
    "description": "<p><b>Suporte de Vara Slim em Borracha</b> — Chumbada Oficial</p>\n<p>Cantoneira em alumínio com apoio e copo em borracha, desenvolvida para oferecer mais proteção e amortecimento para a vara de pesca durante o uso.</p>\n<p>As peças em borracha (Apoio e Copo) ajudam a reduzir o atrito e o desgaste, proporcionando maior durabilidade tanto para o suporte quanto para o equipamento apoiado.</p>\n<p>Disponível nos tamanhos 40cm / 60cm / 85cm / 100cm / 120cm.</p>\n<p>💡 <strong>Dica Chumbada:</strong> As peças de borracha (<strong>Apoio de Borracha</strong> e <strong>Copo de Borracha</strong>) também podem ser compradas separadamente em nosso site caso você precise de reposição!</p>",
    "images": [
      "assets/img/shopify/suporte-vara-slim-borracha-40cm.jpg",
      "assets/img/shopify/suporte-vara-slim-borracha-60cm.jpg",
      "assets/img/shopify/apoio_borracha.jpg",
      "assets/img/shopify/Copo_borracha.jpg",
      "assets/img/shopify/Copo_borracha1.png"
    ],
    "video": "assets/video/shopify/47f1a9c1b54d4381a82a3436e200e3c2.mp4",
    "specs": {
      "Material": "Cantoneira em alumínio com apoio e copo em borracha",
      "Tamanhos Disponíveis": "40cm, 60cm, 85cm, 100cm, 120cm",
      "Itens Avulsos (Reposição)": "Apoio de Borracha e Copo de Borracha disponíveis para compra individual"
    },
    "section": "Suportes"
  },
  {
    "id": 51,
    "slug": "suporte-horizontal-completo",
    "skuVariants": [{"opts": ["40cm"], "sku": "PA12746", "price": 22.2}, {"opts": ["60cm"], "sku": "PA12745", "price": 26.8}, {"opts": ["85cm"], "sku": "PA12744", "price": 32.55}, {"opts": ["1m"], "sku": "PA12743", "price": 36}, {"opts": ["1,2m"], "sku": "PA12742", "price": 40.6}, {"opts": ["Barra 40cm"], "sku": "PA12748", "price": 9.2}, {"opts": ["Barra 60cm"], "sku": "PA12749", "price": 13.8}, {"opts": ["Barra 85cm"], "sku": "PA12750", "price": 19.55}, {"opts": ["Barra 1m"], "sku": "PA12751", "price": 23}, {"opts": ["Barra 1,2m"], "sku": "PA12752", "price": 27.6}, {"opts": ["Somente peça plástica"], "sku": "PA12747", "price": 13}],
    "section": "Suportes",
    "category": "Suportes",
    "name": "Suporte Horizontal Completo",
    "price": "R$ 22,20",
    "img": "assets/img/shopify/photo_2025-03-24_07-29-37_2.jpg",
    "link": "https://chumbadas.com.br/products/suporte-horiziontal?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "40cm",
        "R$ 22,20"
      ],
      [
        "60cm",
        "R$ 26,80"
      ],
      [
        "85cm",
        "R$ 32,55"
      ],
      [
        "1m",
        "R$ 36,00"
      ],
      [
        "1,2m",
        "R$ 40,60"
      ],
      [
        "Barra 40cm",
        "R$ 9,20"
      ],
      [
        "Barra 60cm",
        "R$ 13,80"
      ],
      [
        "Barra 85cm",
        "R$ 19,55"
      ],
      [
        "Barra 1m",
        "R$ 23,00"
      ],
      [
        "Barra 1,2m",
        "R$ 27,60"
      ],
      [
        "Somente peça plástica",
        "R$ 13,00"
      ]
    ],
    "description": "<p>Suporte Horizontal – Precisão e Praticidade para sua Pescaria</p>\n<p>O Suporte Horizontal foi desenvolvido para oferecer conforto, precisão e agilidade durante a pescaria. Ele mantém a vara paralela ao chão, em um ângulo de 90° em relação ao corpo do pescador, o que torna o movimento de fisgada mais rápido e natural no momento em que a vara é retirada do suporte.</p>\n<p>Ideal para pescarias finesse, de tilápia e carpas, onde a observação da linha é essencial, o Suporte Horizontal permite que o pescador fique atento aos mínimos movimentos. Também é perfeito para quando você está iscando ou preparando outra vara, mantendo a ponta da vara sempre visível.</p>\n<p>Versátil e resistente. Fabricado com termoplástico de engenharia.<br>Em dias de vento, ele é muito útil, pois com a vara abaixada teremos menos incidência do vento sobre a linha.</p>\n<p>É extremamente útil em plataformas de pesca e pesqueiros, especialmente em campeonatos, onde a agilidade faz a diferença.</p>\n<p>Compatível com os nossos Suportes Slim e Suportes Premium, ele pode ser adquirido separadamente e acoplado facilmente às cantoneiras existentes.</p>\n<p>Disponível nos tamanhos:<br>40 cm, 60 cm, 85 cm, 1 m e 1,20 m – montado e pronto para uso.<br>Escolha o tamanho ideal de acordo com o tipo de pescaria e altura do suporte desejada.</p>\n<p>Seja para pesca de fundo ou para pesca onde é necessário observar a linha, o Suporte Horizontal é o aliado certo para elevar sua performance na beira d’água.</p>",
    "images": [
      "assets/img/shopify/photo_2025-03-24_07-29-37_2.jpg",
      "assets/img/shopify/photo_2025-03-24_07-29-37.jpg",
      "assets/img/shopify/Suporte-horizontal-completo-close.jpg",
      "assets/img/shopify/Suporte-horizontal-05.jpg",
      "assets/img/shopify/Suporte-horizontal-barra.jpg",
      "assets/img/shopify/Suporte-horizontal-completo.jpg"
    ],
    "video": "assets/video/shopify/83845fc30b594b96a4169d4930aa675d.mp4",
    "specs": {
      "Material": "Plástico de engenharia de alta densidade",
      "Comprimento/Medida": "40 CM"
    }
  },
  {
    "id": 58,
    "slug": "apoio-para-barco-com-elastico",
    "skuVariants": [{"opts": [], "sku": "PA12929", "price": 19.9}],
    "category": "Suportes",
    "name": "Apoio para Barco com Elástico",
    "price": "R$ 19,90",
    "img": "assets/img/shopify/apoio-para-barco.png",
    "link": "https://chumbadas.com.br/products/apoio-barco-de-borracha?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p><span data-sheets-root=\"1\">Apoio Barco de Borracha – Proteção prática e eficaz para suas varas <br><br>O Apoio Barco de Borracha é a solução ideal para quem transporta varas de pesca em barcos de alumínio ou qualquer embarcação com cantos em 90 graus. Fabricado em material soft de borracha, ele funciona como uma cantoneira de encaixe simples, que dispensa parafusos, colas ou furos. <br><br>Sua instalação é extremamente fácil: basta apoiar o produto no canto do barco e, com o próprio peso, ele já fica fixado, oferecendo um apoio seguro para suas varas durante o transporte, especialmente em trajetos com muitas ondulações ou impacto de ondas — tão comuns em rios e canais. <br><br>Além de manter as varas firmes, o Apoio Barco de Borracha protege contra riscos, trincas e danos que podem ocorrer quando as varas ficam em contato direto com o casco metálico. <br><br>Simples, eficiente e indispensável para pescadores que valorizam seus equipamentos.</span></p>",
    "images": [
      "assets/img/shopify/apoio-para-barco.png",
      "assets/img/shopify/suporte-de-barco-capa.png"
    ],
    "video": "",
    "specs": {
      "Material": "Borracha macia soft flexível (Proteção contra trincas/arranhões)",
      "Encaixe": "Cantoneira para cantos de 90 graus (Dispensa furos, parafusos ou cola)",
      "Indicação": "Transporte seguro de varas de pesca em barcos de alumínio"
    },
    "section": "Suportes"
  },
  {
    "id": 62,
    "slug": "kit-suporte-carretilha-e-molinete-individual",
    "skuVariants": [{"opts": ["Azul"], "sku": "PA12564"}, {"opts": ["Amarelo"], "sku": "PA12565"}, {"opts": ["Branco"], "sku": "PA12567"}, {"opts": ["Cinza"], "sku": "PA12568"}, {"opts": ["Laranja"], "sku": "PA12569"}, {"opts": ["Preto"], "sku": "PA12566"}, {"opts": ["Rosa"], "sku": "PA12570"}, {"opts": ["Verde"], "sku": "PA12573"}, {"opts": ["Vermelho"], "sku": "PA12572"}],
    "category": "Suportes",
    "name": "Kit Suporte Carretilha e Molinete Individual",
    "price": "R$ 29,00",
    "img": "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-capa.png",
    "link": "https://chumbadas.com.br/products/kit-suporte-para-carretilha-e-molinete-indivudual?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Cinza",
        "#94a3b8"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Verde",
        "#22c55e"
      ],
      [
        "Vermelho",
        "#dc2626"
      ]
    ],
    "description": "<p>Suporte para Carretilha e Molinete – Chumbada Oficial</p>\n<p>Mantenha seus equipamentos organizados e sempre prontos para ação com o Suporte para Carretilha e Molinete da Chumbada Oficial!</p>\n<p>Desenvolvido para comportar a maioria dos molinetes e carretilhas disponíveis no mercado, esse suporte é a solução ideal para quem busca praticidade e otimização de espaço.</p>\n<p>✔️ Kit completo com 4 peças<br>✔️ Instalação vertical, perfeita para locais com pouco espaço<br>✔️ Compatível com diversos modelos de carretilha e molinete<br>✔️ Disponível em diversas cores<br>✔️ Acompanha 4 buchas e 4 parafusos para fácil instalação</p>\n<p>Ideal para organizar seu equipamento de pesca em casa, na garagem, atras de portas. Praticidade, segurança e eficiência em um só produto!</p>",
    "images": [
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-capa.png",
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-preto.png",
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-vermelho.png",
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-rosa.png",
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-azul.png",
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-amarelo.png",
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-verde.png",
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-laranja.png",
      "assets/img/shopify/Suporte-para-carretilha-e-molinete-individual-branco.png",
      "assets/img/shopify/suporte-para-carretilha-individual-solapa-branco.jpg",
      "assets/img/shopify/suporte-para-carretilha-individual-solapa-rosa.jpg",
      "assets/img/shopify/suporte-para-carretilha-individual-solapa-laranja.jpg",
      "assets/img/shopify/suporte-para-carretilha-individual-solapa-verde.jpg",
      "assets/img/shopify/suporte-para-carretilha-individual-solapa-amarelo.jpg",
      "assets/img/shopify/suporte-para-carretilha-individual-solapa-preto.jpg",
      "assets/img/shopify/suporte-para-carretilha-individual-solapa-azul.jpg",
      "assets/img/shopify/suporte-para-carretilha-individual-solapa-vermelho.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Plástico de engenharia de alta densidade",
      "Conteúdo": "Kit com 4 peças (Acompanha 4 parafusos e 4 buchas)",
      "Instalação": "Vertical (Perfeito para economizar espaço em paredes e garagens)"
    },
    "section": "Suportes"
  },
  {
    "id": 63,
    "slug": "adaptador-de-vara-para-suporte-de-molinete",
    "skuVariants": [{"opts": [], "sku": "ADP07000004", "price": 27}],
    "category": "Suportes",
    "name": "Adaptador de Vara para Suporte de Molinete",
    "price": "R$ 27,00",
    "img": "assets/img/shopify/adaptador-de-vara.jpg",
    "link": "https://chumbadas.com.br/products/adaptador-de-vara-para-suporte-de-molinete?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>Suporte de vara Chumbada Oficial - O Suporte de vara da Chumbada Oficial é fabricado com os melhores materiais disponíveis no mercado, o alumínio é o mais resistente da atualidade, a borracha foi especialmente desenvolvida para não se degradar nem em dias de sol forte e nem na chuva, unindo resistência e durabilidade.<br>O grande diferencial desse suporte é a proteção que o mesmo irá oferecer ao seu equipamento uma vez que a borracha é macia e não risca a vara como outros materiais mais rígidos.<br>O Suporte de vara da Chumbada Oficial foi testado e modificado durante meses por muitos pescadores conceituados no mercado até chegar ao nível atual de excelência. Seu design foi projetado para atender diversas situações de pesca podendo apoiar a vara de lado, deitada ou simplesmente de pé. Nos nossos testes reais, mesmo com ventos fortes o suporte atendeu todas as nossas expectativas.<br>Outro grande diferencial é o encaixe auxiliar na parte traseira da “ferradura” o mesmo permite apoiar a vara enquanto o pescador faz a iscagem ou a troca de chicotes com maior conforto, é possível também sacar o peixe com as mão livres.<br>O Suporte de vara da Chumbada Oficial possui um top de apoio do copo como sugestão porém é possível regular o mesmo em diversas alturas sob pressão sem parafusos ou travas evitando assim problemas futuros de reposição de peças.</p>",
    "images": [
      "assets/img/shopify/adaptador-de-vara.jpg"
    ],
    "video": "assets/video/shopify/f048e0960ef04c0da3f8fd8af9ab1fe5.mp4",
    "specs": {
      "Material": "Alumínio de alta resistência e borracha especial UV (Não degrada no sol/chuva)",
      "Diferencial": "Apoio traseiro para iscagem ou troca de chicotes com as mãos livres",
      "Regulagem": "Altura sob pressão sem necessidade de parafusos ou travas"
    },
    "section": "Suportes"
  },
  {
    "id": 15,
    "slug": "copo-organizador",
    "skuVariants": [{"opts": ["P", "Branco"], "sku": "'70070110100909"}, {"opts": ["P", "Preto"], "sku": "'70070110100902"}, {"opts": ["M", "Branco"], "sku": "'70070110200909"}, {"opts": ["M", "Preto"], "sku": "'70070110200902"}, {"opts": ["G", "Branco"], "sku": "'70070110300909"}, {"opts": ["G", "Preto"], "sku": "'70070110300902"}, {"opts": ["Kit:P/M/G", "Branco"], "sku": "'70070111230909"}, {"opts": ["Kit:P/M/G", "Preto"], "sku": "'70070111230902"}],
    "category": "Organização",
    "name": "Copo Organizador",
    "price": "a partir de R$ 2,33",
    "img": "assets/img/shopify/c4dd0fe0-b913-4b7f-981a-2bf5407f2337.png",
    "link": "https://chumbadas.com.br/products/copo-organizador?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "a partir de R$ 2,33"
      ],
      [
        "M",
        "a partir de R$ 3,20"
      ],
      [
        "G",
        "a partir de R$ 5,00"
      ],
      [
        "Kit",
        "R$ 9,69"
      ]
    ],
    "swatches": [
      [
        "Preto",
        "#111827"
      ],
      [
        "Branco",
        "#ffffff"
      ]
    ],
    "description": "<p>Kit de Copos Organizadores PMG – Chumbada Oficial</p>\n<p>Pensando na praticidade que todo pescador precisa na beira d’água, a Chumbada Oficial agora conta com o Kit de Copos Organizadores PMG.</p>\n<p>Antes disponível apenas no tamanho G, ideal para acomodar o carretel que guarda os chicotes, agora a linha ficou ainda mais completa com os tamanhos P e M. Eles surgiram para ajudar o pescador a organizar e transportar, de forma prática, diversos acessórios indispensáveis para a pescaria.</p>\n<p>Os copos P e M são perfeitos para guardar stopper, chumbadas, dedeiras e muitos outros itens, mantendo tudo bem separado, protegido e sempre à mão. Já o tamanho G continua sendo a escolha certa para quem precisa armazenar o carretel de chicotes com segurança e praticidade.</p>\n<p>Agora, com o Kit PMG, o pescador tem mais versatilidade para montar sua organização do jeito que preferir, levando tudo em compartimentos compactos, práticos e fáceis de transportar para qualquer pescaria.</p>\n<p>Mais organização, praticidade e eficiência para acompanhar você em toda pescaria.</p>",
    "images": [
      "assets/img/shopify/c4dd0fe0-b913-4b7f-981a-2bf5407f2337.png",
      "assets/img/shopify/copo_branco.jpg",
      "assets/img/shopify/copo_preto.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Plástico rígido de alta durabilidade",
      "Conteúdo": "Kit com tamanhos P, M e G",
      "Indicação": "Organizar stoppers, chumbadas, dedeiras (P/M) e carretéis de chicotes (G)"
    },
    "section": "Organização"
  },
  {
    "id": 16,
    "slug": "copo-para-carretel-g",
    "skuVariants": [{"opts": ["Laranja"], "sku": "PA10323", "price": 5}, {"opts": ["Roxo"], "sku": "PA10322", "price": 5}, {"opts": ["Rosa"], "sku": "PA10321", "price": 5}, {"opts": ["Azul"], "sku": "PA10325", "price": 5}],
    "category": "Organização",
    "name": "Copo para Carretel G",
    "price": "R$ 5,00",
    "img": "assets/img/shopify/pesca-13.jpg",
    "link": "https://chumbadas.com.br/products/copo-g-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Roxo",
        "#7c3aed"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Azul",
        "#2563eb"
      ]
    ],
    "description": "<p>O Copo para guardar chicotes da Chumbada está disponível em várias cores, o que permite que você escolha a que mais combina com o seu estilo, personalidade e claro organizado por cor se for o caso. Além disso, é um acessório resistente e durável, que protege seus chicotes de possíveis danos e ajuda a prolongar sua vida útil.</p>\n<p>Este copo foi desenvolvido exatamente para comportar 5 Carretéis para Chicotes, em cada carretel 5 chicotes portanto em um copo desses é possível levar 25 chicotes, dividindo em Beira, Meia Água, Fundo ou de qualquer outra forma que preferir.</p>\n<p>Com esse produto, você pode organizar seus chicotes de forma prática e fácil, garantindo que eles estejam sempre prontos para serem utilizados. Não perca mais tempo procurando seus chicotes no fundo da bolsa ou caixa de pesca. Adquira agora o Copo para guardar chicotes da Chumbada e tenha um acessório de pesca de alta qualidade em suas mãos.</p>",
    "images": [
      "assets/img/shopify/pesca-13.jpg",
      "assets/img/shopify/pesca-14.jpg",
      "assets/img/shopify/copo-capa.png",
      "assets/img/shopify/copo-amarelo.png",
      "assets/img/shopify/copo-cinza.png",
      "assets/img/shopify/copo-laranja.png",
      "assets/img/shopify/copo-rosa.png",
      "assets/img/shopify/copo-roxo.png",
      "assets/img/shopify/copo-azul.png"
    ],
    "video": "assets/video/shopify/a8fd4c77c94e42d5a9254dda44a98f4a.mp4",
    "specs": {
      "Material": "Plástico rígido de alta durabilidade com tampa segura",
      "Capacidade": "Comporta 5 carretéis de chicotes (Até 25 chicotes guardados)",
      "Indicação": "Proteção e organização rápida de chicotes e pernadas de pesca de praia"
    },
    "section": "Organização"
  },
  {
    "id": 30,
    "slug": "porta-elastricot",
    "skuVariants": [{"opts": ["Amarelo"], "sku": "PA10216"}, {"opts": ["Azul"], "sku": "PA10220"}, {"opts": ["Branco"], "sku": "PA10219"}, {"opts": ["Laranja"], "sku": "PA10221"}, {"opts": ["Rosa"], "sku": "PA10217"}, {"opts": ["Preto"], "sku": "PA10214"}, {"opts": ["Translúcido"], "sku": "PE70160814"}, {"opts": ["Verde"], "sku": "PA10215"}, {"opts": ["Vermelho"], "sku": "PA10213"}],
    "category": "Organização",
    "name": "Porta Elastricot",
    "price": "R$ 6,30",
    "img": "assets/img/shopify/porta-elastricot.png",
    "link": "https://chumbadas.com.br/products/porta-elastricot?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Translúcido",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Verde",
        "#22c55e"
      ],
      [
        "Vermelho",
        "#dc2626"
      ]
    ],
    "description": "<p>O Porta Elastricot da chumbada é prático e funcional, fabricado em polietileno, combinando leveza e resistência não incomoda no pescoço, sua maior novidade é a ausência de furos facilitando o manuseio no momento de colocar o elastricot, ideal para uso a noite ou por pessoas que possuem dificuldade visual, não há a necessidade de agulhas e nem precisa de habilidade soprando o elástico pelo orifício como nos Porta elastricot existentes no mercado.</p>",
    "images": [
      "assets/img/shopify/porta-elastricot.png",
      "assets/img/shopify/porta-elastricot-azul-claro.png",
      "assets/img/shopify/portaeslatricot.jpg",
      "assets/img/shopify/porta-elastricot-amarelo.png",
      "assets/img/shopify/porta-elastricot-preto.png",
      "assets/img/shopify/porta-elastricot-rosa.png",
      "assets/img/shopify/porta-elastricot-verde.png",
      "assets/img/shopify/porta-elastricot-vermelho.png",
      "assets/img/shopify/porta-elastricot-branco.png",
      "assets/img/shopify/porta_elastricot_translucido.jpg"
    ],
    "video": "assets/video/shopify/832fce9668cf4ebc8742747ac8f5b028.mp4",
    "specs": {
      "Material": "Polietileno leve e resistente (Não incomoda no pescoço)",
      "Diferencial": "Ausência de furos (Sem necessidade de soprar a linha ou usar agulhas)",
      "Uso": "Fácil manuseio com as mãos, ideal para pescarias noturnas"
    },
    "section": "Organização"
  },
  {
    "id": 31,
    "slug": "porta-isca-e-chumbada",
    "skuVariants": [{"opts": ["Preto"], "sku": "PA11980"}, {"opts": ["Branco"], "sku": "PA10023"}, {"opts": ["Branco Eco"], "sku": "'701742"}],
    "category": "Organização",
    "name": "Porta Isca e Chumbada",
    "price": "R$ 35,00",
    "img": "assets/img/shopify/porta-isca-capa.png",
    "link": "https://chumbadas.com.br/products/porta-isca-e-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Preto",
        "#111827"
      ],
      [
        "Branco",
        "#ffffff"
      ]
    ],
    "variantImageMap": {
      "::Preto": "assets/img/shopify/photo_2024-12-03_06-46-17.jpg",
      "::Branco": "assets/img/shopify/porta-isca-capa.png"
    },
    "description": "<p>O Porta Isca e Chumbada é fabricado em plástico altamente resistente com rosca entre corpo e tampa assegurando que a mesma irá permanecer fechada, o mesmo possui alça de encaixe e desencaixe pois assim o pescador pode pendurar no carrinho de pesca, na cadeira ou na secretária de pesca.</p>\n<p>O Suporte pode ser usado para chumbadas organizando assim a caixa de pesca e facilitando o manuseio das mesmas, os orifícios da tampa servem para deixar algumas chumbadas em espera.</p>\n<p>O Suporte pode ser usado para colocar iscas, os orifícios da tampa permitem uma ventilação aumentando assim a qualidade das iscas.</p>",
    "images": [
      "assets/img/shopify/porta-isca-capa.png",
      "assets/img/shopify/portaisca.jpg",
      "assets/img/shopify/photo_2024-12-03_06-46-17.jpg",
      "assets/img/shopify/photo_2024-12-03_06-46-18.jpg",
      "assets/img/shopify/photo_2024-12-04_14-13-22.jpg"
    ],
    "video": "assets/video/shopify/27352f06c76d4c6d8196c5a1c6b71cac.mp4",
    "specs": {
      "Material": "Plástico de engenharia com tampa de rosca de alta segurança",
      "Funções": "Organizar chumbadas na caixa de pesca ou armazenar iscas naturais na beira da água",
      "Diferenciais": "Alça de engate rápido e tampa com furos de ventilação para iscas"
    },
    "section": "Organização"
  },
  {
    "id": 32,
    "slug": "porta-pernada-e-chicote",
    "skuVariants": [{"opts": ["Branco"], "sku": "410200000003", "price": 30}, {"opts": ["Rosa"], "sku": "410200000004", "price": 30}, {"opts": ["Areia"], "sku": "410200000001", "price": 30}, {"opts": ["Preto"], "sku": "410200000005", "price": 30}],
    "category": "Organização",
    "name": "Porta Pernada e Chicote",
    "price": "R$ 30,00",
    "img": "assets/img/shopify/sedalha-areia-capa.png",
    "link": "https://chumbadas.com.br/products/porta-pernadas-e-chicotes?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Areia",
        "#ece0ca"
      ],
      [
        "Preto",
        "#111827"
      ]
    ],
    "description": "<a href=\"https://youtu.be/tcXANAsZPk8\" title=\"Entenda o Porta Pernada Cano\">Porta Pernada Cano</a> – escolha de maneira fácil a pernada a ser usada, nesse novo organizador de anzóis empatados o pescador tem a opção de guardar 50 ou 100 anzóis (dependendo do tamanho do anzol) nos 50 canais divididos ao redor do produto.<br data-mce-fragment=\"1\">O Porta Pernada Cano é composto por um apoio de anzol, um pedaço de cano de esgoto 50mm padrão de mercado e uma peça de borracha onde é travada a linha, o mesmo será vendido em 8 configurações diferentes 30cm, 40cm, 50cm, 60cm, 70cm, 80cm, 100cm e a opção 30/60cm onde é possível guardar pernadas de 30cm e 60cm no mesmo cano pois o Trava Linha Cano de borracha tem um conector onde é possível estender o conjunto com mais canos.<br data-mce-fragment=\"1\">O comprador pode escolher adquirir o Porta Pernada Cano completo, somente o cano já cortado na medida para 30cm, 40cm, 50cm, 60cm, 70cm, 80cm, 100cm ou comprar somente as peças que fazem sua composição o Apoio Anzol Cano ou o Trava Linha Cano (borracha).",
    "images": [
      "assets/img/shopify/sedalha-areia-capa.png",
      "assets/img/shopify/sedalha-areia.png",
      "assets/img/shopify/sedalha-rosa.png",
      "assets/img/shopify/porta_pernada_e_chicotes_branco.jpg",
      "assets/img/shopify/porta_pernada_e_chicotes_preto.jpg"
    ],
    "video": "https://www.youtube.com/watch?v=hmKuiqs2vT0&t=6s",
    "specs": {
      "Material": "Borracha premium",
      "Comprimento/Medida": "30CM"
    },
    "section": "Organização"
  },
  {
    "id": 52,
    "slug": "varal-chumbada",
    "skuVariants": [{"opts": ["Completo"], "sku": "PA11993", "price": 169}, {"opts": ["Superior com tubo"], "sku": "PA12463", "price": 128.92}],
    "category": "Organização",
    "name": "Varal Chumbada",
    "price": "R$ 169,00",
    "img": "assets/img/shopify/Varal-02.jpg",
    "link": "https://chumbadas.com.br/products/varal-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Completo",
        "R$ 169,00"
      ],
      [
        "Superior com tubo",
        "R$ 128,92"
      ]
    ],
    "description": "<p>Varal da Chumbada Oficial – Agilidade e Praticidade na Sua Pescaria!</p>\n<p>O Varal da Chumbada Oficial foi desenvolvido para tornar sua pescaria muito mais dinâmica e eficiente. Ele permite que você prepare o próximo chicote enquanto a linha atual está na água, garantindo que sua pescaria seja contínua e estratégica. Com ele, você pode montar diversos tipos de chicotes – seja para pesca na beira, meia-água ou fundo – e testar diferentes configurações de pernadas sem perder tempo.</p>\n<p>Vantagens do Varal da Chumbada Oficial:</p>\n<p>✅ Retrátil e Compacto – Quando fechado, mede apenas 1,40m, podendo ser facilmente guardado em qualquer case de vara de pesca. Esse tamanho é menor que um terço dos caniços convencionais de pesca de praia, garantindo praticidade no transporte.</p>\n<p>✅ Expansível para Maior Versatilidade – Quando esticado, atinge 2,50m, ideal para praias com areia fofa ou de tombo, onde é necessário afundar bem o varal para evitar que a maré o derrube. Também atende perfeitamente pescadores mais altos e aqueles que utilizam chicotes maiores.</p>\n<p>✅ Pente de Borracha – Proteção para Sua Linha – O pente do varal é feito de borracha, evitando danos à linha e proporcionando segurança no manuseio. Além disso, ele é totalmente preenchido por pente, facilitando a colocação do chicote sem a necessidade de buscar um ponto de apoio específico.</p>\n<p>✅ Barras de Pente Dobráveis – As barras de suporte do pente são dobráveis, tornando o transporte ainda mais fácil e compacto.</p>\n<p>✅ Alta Qualidade e Resistência – Fabricado com materiais de alta durabilidade e resistência, o Varal da Chumbada Oficial foi projetado e testado para garantir o melhor desempenho na sua pescaria.</p>\n<p>Se você quer mais praticidade, rapidez e eficiência na pesca de praia, o Varal da Chumbada Oficial é a escolha ideal. Com ele, sua pescaria se torna mais ágil e estratégica, garantindo melhores resultados!</p>",
    "images": [
      "assets/img/shopify/Varal-02.jpg",
      "assets/img/shopify/Varal-01.jpg",
      "assets/img/shopify/Varal-03.jpg",
      "assets/img/shopify/photo_1_2026-01-13_12-25-08.jpg",
      "assets/img/shopify/photo_2_2026-01-13_12-25-08.jpg",
      "assets/img/shopify/photo_3_2026-01-13_12-25-08.jpg",
      "assets/img/shopify/photo_4_2026-01-13_12-25-08.jpg",
      "assets/img/shopify/photo_5_2026-01-13_12-25-08.jpg",
      "assets/img/shopify/photo_6_2026-01-13_12-25-08.jpg",
      "assets/img/shopify/photo_7_2026-01-13_12-25-08.jpg",
      "assets/img/shopify/photo_8_2026-01-13_12-25-08.jpg",
      "assets/img/shopify/photo_9_2026-01-13_12-25-08.jpg"
    ],
    "video": "assets/video/shopify/d64300038abb454586b178602fb6bc56.mp4",
    "specs": {
      "Material": "Borracha premium",
      "Comprimento/Medida": "1,40M"
    },
    "section": "Organização"
  },
  {
    "id": 53,
    "slug": "porta-pernada-cano",
    "skuVariants": [{"opts": ["Porta Pernada Completo - 20cm", "Branco"], "sku": "PA11290", "price": 11.84}, {"opts": ["Porta Pernada Completo - 20cm", "Azul"], "sku": "PA11291", "price": 12.83}, {"opts": ["Porta Pernada Completo - 20cm", "Marrom Claro"], "sku": "PA11292", "price": 12.83}, {"opts": ["Porta Pernada Completo - 30cm", "Branco"], "sku": "PA0143", "price": 13.06}, {"opts": ["Porta Pernada Completo - 30cm", "Azul"], "sku": "PA0159", "price": 14.29}, {"opts": ["Porta Pernada Completo - 30cm", "Marrom Claro"], "sku": "PA0151", "price": 14.29}, {"opts": ["Porta Pernada Completo - 30cm+30cm", "Branco"], "sku": "PA0144", "price": 23.43}, {"opts": ["Porta Pernada Completo - 30cm+30cm", "Azul"], "sku": "PA0160", "price": 25.89}, {"opts": ["Porta Pernada Completo - 30cm+30cm", "Marrom Claro"], "sku": "PA0152", "price": 25.89}, {"opts": ["Porta Pernada Completo - 40cm", "Branco"], "sku": "PA0145", "price": 14.38}, {"opts": ["Porta Pernada Completo - 40cm", "Azul"], "sku": "PA0161", "price": 15.88}, {"opts": ["Porta Pernada Completo - 40cm", "Marrom Claro"], "sku": "PA0153", "price": 15.88}, {"opts": ["Porta Pernada Completo - 50cm", "Branco"], "sku": "PA0146", "price": 15.71}, {"opts": ["Porta Pernada Completo - 50cm", "Azul"], "sku": "PA0162", "price": 17.47}, {"opts": ["Porta Pernada Completo - 50cm", "Marrom Claro"], "sku": "PA0154", "price": 17.47}, {"opts": ["Porta Pernada Completo - 60cm", "Branco"], "sku": "PA0147", "price": 17.23}, {"opts": ["Porta Pernada Completo - 60cm", "Azul"], "sku": "PA0163", "price": 19.3}, {"opts": ["Porta Pernada Completo - 60cm", "Marrom Claro"], "sku": "PA0155", "price": 19.3}, {"opts": ["Porta Pernada Completo - 70cm", "Branco"], "sku": "PA0148", "price": 18.65}, {"opts": ["Porta Pernada Completo - 70cm", "Azul"], "sku": "PA0164", "price": 21}, {"opts": ["Porta Pernada Completo - 70cm", "Marrom Claro"], "sku": "PA0156", "price": 21}, {"opts": ["Porta Pernada Completo - 80cm", "Branco"], "sku": "PA0149", "price": 20.18}, {"opts": ["Porta Pernada Completo - 80cm", "Azul"], "sku": "PA0165", "price": 22.84}, {"opts": ["Porta Pernada Completo - 80cm", "Marrom Claro"], "sku": "PA0157", "price": 22.84}, {"opts": ["Porta Pernada Completo - 100cm", "Branco"], "sku": "PA0150", "price": 23.13}, {"opts": ["Porta Pernada Completo - 100cm", "Azul"], "sku": "PA0166", "price": 26.38}, {"opts": ["Porta Pernada Completo - 100cm", "Marrom Claro"], "sku": "PA0158", "price": 26.38}, {"opts": ["Somente Cano - 20cm", "Branco"], "sku": "PA11293", "price": 4.95}, {"opts": ["Somente Cano - 20cm", "Azul"], "sku": "PA11294", "price": 5.94}, {"opts": ["Somente Cano - 20cm", "Marrom Claro"], "sku": "PA11295", "price": 5.94}, {"opts": ["Somente Cano - 30cm", "Branco"], "sku": "PA0170", "price": 6.17}, {"opts": ["Somente Cano - 30cm", "Azul"], "sku": "PA0184", "price": 7.4}, {"opts": ["Somente Cano - 30cm", "Marrom Claro"], "sku": "PA10182", "price": 7.4}, {"opts": ["Somente Cano - 40cm", "Branco"], "sku": "PA0171", "price": 7.49}, {"opts": ["Somente Cano - 40cm", "Azul"], "sku": "PA0185", "price": 8.99}, {"opts": ["Somente Cano - 40cm", "Marrom Claro"], "sku": "PA10183", "price": 8.99}, {"opts": ["Somente Cano - 50cm", "Branco"], "sku": "PA0172", "price": 8.82}, {"opts": ["Somente Cano - 50cm", "Azul"], "sku": "PA0186", "price": 10.58}, {"opts": ["Somente Cano - 50cm", "Marrom Claro"], "sku": "PA10184", "price": 10.58}, {"opts": ["Somente Cano - 60cm", "Branco"], "sku": "PA0173", "price": 10.34}, {"opts": ["Somente Cano - 60cm", "Azul"], "sku": "PA0187", "price": 12.41}, {"opts": ["Somente Cano - 60cm", "Marrom Claro"], "sku": "PA10185", "price": 12.41}, {"opts": ["Somente Cano - 70cm", "Branco"], "sku": "PA0174", "price": 11.76}, {"opts": ["Somente Cano - 70cm", "Azul"], "sku": "PA0188", "price": 14.11}, {"opts": ["Somente Cano - 70cm", "Marrom Claro"], "sku": "PA10186", "price": 14.11}, {"opts": ["Somente Cano - 80cm", "Branco"], "sku": "PA0175", "price": 13.29}, {"opts": ["Somente Cano - 80cm", "Azul"], "sku": "PA0189", "price": 15.95}, {"opts": ["Somente Cano - 80cm", "Marrom Claro"], "sku": "PA10187", "price": 15.95}, {"opts": ["Somente Cano - 100cm", "Branco"], "sku": "PA0176", "price": 16.24}, {"opts": ["Somente Cano - 100cm", "Azul"], "sku": "PA0190", "price": 19.49}, {"opts": ["Somente Cano - 100cm", "Marrom Claro"], "sku": "PA10188", "price": 19.49}, {"opts": ["Trava Linha Cano (Borracha)", "Branco"], "sku": "PA0167", "price": 4.2}, {"opts": ["Trava Linha Cano (Borracha)", "Azul"], "sku": "PA0167", "price": 4.2}, {"opts": ["Trava Linha Cano (Borracha)", "Marrom Claro"], "sku": "PA0167", "price": 4.2}, {"opts": ["Apoio Anzol Cano", "Branco"], "sku": "PA0168", "price": 2.69}, {"opts": ["Apoio Anzol Cano", "Azul"], "sku": "PA0168", "price": 2.69}, {"opts": ["Apoio Anzol Cano", "Marrom Claro"], "sku": "PA0168", "price": 2.69}],
    "category": "Organização",
    "name": "Porta Pernada Cano",
    "price": "R$ 11,84",
    "img": "assets/img/shopify/cano-capa.png",
    "link": "https://chumbadas.com.br/products/porta-pernada-cano?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Porta Pernada Completo - 20cm",
        "a partir de R$ 11,84"
      ],
      [
        "Porta Pernada Completo - 30cm",
        "a partir de R$ 13,06"
      ],
      [
        "Porta Pernada Completo - 30cm+30cm",
        "a partir de R$ 23,43"
      ],
      [
        "Porta Pernada Completo - 40cm",
        "a partir de R$ 14,38"
      ],
      [
        "Porta Pernada Completo - 50cm",
        "a partir de R$ 15,71"
      ],
      [
        "Porta Pernada Completo - 60cm",
        "a partir de R$ 17,23"
      ],
      [
        "Porta Pernada Completo - 70cm",
        "a partir de R$ 18,65"
      ],
      [
        "Porta Pernada Completo - 80cm",
        "a partir de R$ 20,18"
      ],
      [
        "Porta Pernada Completo - 100cm",
        "a partir de R$ 23,13"
      ],
      [
        "Somente Cano - 20cm",
        "a partir de R$ 4,95"
      ],
      [
        "Somente Cano - 30cm",
        "a partir de R$ 6,17"
      ],
      [
        "Somente Cano - 40cm",
        "a partir de R$ 7,49"
      ],
      [
        "Somente Cano - 50cm",
        "a partir de R$ 8,82"
      ],
      [
        "Somente Cano - 60cm",
        "a partir de R$ 10,34"
      ],
      [
        "Somente Cano - 70cm",
        "a partir de R$ 11,76"
      ],
      [
        "Somente Cano - 80cm",
        "a partir de R$ 13,29"
      ],
      [
        "Somente Cano - 100cm",
        "a partir de R$ 16,24"
      ],
      [
        "Trava Linha Cano (Borracha)",
        "R$ 4,20"
      ],
      [
        "Apoio Anzol Cano",
        "R$ 2,69"
      ]
    ],
    "swatches": [
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Marrom Claro",
        "#78350f"
      ]
    ],
    "variantImageMap": {
      "Porta Pernada Completo - 20cm::Branco": "assets/img/shopify/branco.png",
      "Porta Pernada Completo - 20cm::Azul": "assets/img/shopify/20cm-azul.png",
      "Porta Pernada Completo - 20cm::Marrom Claro": "assets/img/shopify/marrom.png",
      "Porta Pernada Completo - 30cm::Branco": "assets/img/shopify/30-cm-banco-regua_02370db5-378e-4070-b6e9-852bbfac9cdf.png",
      "Porta Pernada Completo - 30cm::Azul": "assets/img/shopify/30-cm-azul-regua_376cc6b4-1160-4d5c-b523-be2cbe671648.png",
      "Porta Pernada Completo - 30cm::Marrom Claro": "assets/img/shopify/30cm-marrom_4aa55bbc-ab4f-44e0-9c37-d56b04cf00f8.png",
      "Porta Pernada Completo - 30cm+30cm::Branco": "assets/img/shopify/30-e-60-branco-regua_d8f1d52e-603e-4e64-bee6-2f12e81baf32.png",
      "Porta Pernada Completo - 30cm+30cm::Azul": "assets/img/shopify/40-cm-azul-regua_6495daf4-3220-434a-b994-277e00969399.png",
      "Porta Pernada Completo - 30cm+30cm::Marrom Claro": "assets/img/shopify/30-60cm_c7df46b8-6d6e-4564-93c0-687a0bdf4f8f.png",
      "Porta Pernada Completo - 40cm::Branco": "assets/img/shopify/40-cm-banco-regua_58e2bc0c-46f3-4fde-bcf8-6dbb33804f90.png",
      "Porta Pernada Completo - 40cm::Azul": "assets/img/shopify/40-cm-azul-regua_d32270c8-fe09-48ef-84b3-3fa584aeb439.png",
      "Porta Pernada Completo - 40cm::Marrom Claro": "assets/img/shopify/40cm_e44bb8d6-7be4-49cb-b370-8d82f215e5c0.png",
      "Porta Pernada Completo - 50cm::Branco": "assets/img/shopify/50-cm-banco-regua_53482abb-2fa1-4b44-b86b-bace6b09a6de.png",
      "Porta Pernada Completo - 50cm::Azul": "assets/img/shopify/50-cm-azul-regua_5a0e8a91-19a2-41dc-ab33-cbe413896845.png",
      "Porta Pernada Completo - 50cm::Marrom Claro": "assets/img/shopify/50cm_bb8b1f4c-7afc-4b13-bbe6-338a58e701a2.png",
      "Porta Pernada Completo - 60cm::Branco": "assets/img/shopify/60-cm-banco-regua_e6bd7a1e-d2b3-41ed-aa2b-b6998f3431e2.png",
      "Porta Pernada Completo - 60cm::Azul": "assets/img/shopify/60-cm-azul-regua_4b7c222f-13bb-4c1a-8837-d8aee716065c.png",
      "Porta Pernada Completo - 60cm::Marrom Claro": "assets/img/shopify/60cm_482d05d6-f5e6-4d36-aedc-454a6a3b573b.png",
      "Porta Pernada Completo - 70cm::Branco": "assets/img/shopify/70-cm-banco-regua_dc6de201-d58a-44d0-ad6f-dd98fb04f8b3.png",
      "Porta Pernada Completo - 70cm::Azul": "assets/img/shopify/70-cm-azul-regua_637cc206-7579-4caf-9109-485de694315b.png",
      "Porta Pernada Completo - 70cm::Marrom Claro": "assets/img/shopify/70cm_6f2163e6-b02b-471b-9e4f-a3c763ca1678.png",
      "Porta Pernada Completo - 80cm::Branco": "assets/img/shopify/80-cm-banco-regua_71d32656-c353-440b-aedf-c83b4cce2322.png",
      "Porta Pernada Completo - 80cm::Azul": "assets/img/shopify/80-cm-azul-regua_4b071c6d-019c-41b2-ab5c-7c6f7fe52006.png",
      "Porta Pernada Completo - 80cm::Marrom Claro": "assets/img/shopify/80cm_0205724a-9fd7-4aef-95f5-389f12d25a67.png",
      "Porta Pernada Completo - 100cm::Branco": "assets/img/shopify/100-cm-banco-regua_ec48c982-5dc9-4420-924b-acdcdb81e324.png",
      "Porta Pernada Completo - 100cm::Azul": "assets/img/shopify/100-cm-azul-regua_109bc051-c339-4701-b570-6cfa3965d1ad.png",
      "Porta Pernada Completo - 100cm::Marrom Claro": "assets/img/shopify/100cm_887f5489-3aa2-4094-be68-091b21b52f17.png",
      "Somente Cano - 20cm::Branco": "assets/img/shopify/SomenteCanoBranco_33cce13b-6a8a-43eb-a42e-c25925f0b4af.jpg",
      "Somente Cano - 20cm::Azul": "assets/img/shopify/SomenteCanoAzul_81c8cb18-1f3e-4158-a0d8-3e648fa9a18e.jpg",
      "Somente Cano - 20cm::Marrom Claro": "assets/img/shopify/somente-cano-40cm_e6bca2ec-d0b2-4b79-b6cf-30cf21387706.png",
      "Somente Cano - 30cm::Branco": "assets/img/shopify/SomenteCanoBranco_6babf043-cb84-4d3c-a509-a71f1d22dc2d.jpg",
      "Somente Cano - 30cm::Azul": "assets/img/shopify/SomenteCanoAzul_9e637403-fc0c-41ff-ad30-463aac2483d6.jpg",
      "Somente Cano - 30cm::Marrom Claro": "assets/img/shopify/somente-cano-30cm_e136635e-c403-47ce-a25a-524284107c07.png",
      "Somente Cano - 40cm::Branco": "assets/img/shopify/SomenteCanoBranco_3484c864-4b72-4a56-9f2a-753a47a8b43f.jpg",
      "Somente Cano - 40cm::Azul": "assets/img/shopify/SomenteCanoAzul_56796aae-3372-4234-9302-ac86f289b659.jpg",
      "Somente Cano - 40cm::Marrom Claro": "assets/img/shopify/somente-cano-40cm_e6bca2ec-d0b2-4b79-b6cf-30cf21387706.png",
      "Somente Cano - 50cm::Branco": "assets/img/shopify/SomenteCanoBranco_96f76d3f-3fe9-435b-98f7-2337b3bf0bb5.jpg",
      "Somente Cano - 50cm::Azul": "assets/img/shopify/SomenteCanoAzul_81c8cb18-1f3e-4158-a0d8-3e648fa9a18e.jpg",
      "Somente Cano - 50cm::Marrom Claro": "assets/img/shopify/somente-cano-50cm_6e62cfdb-4e63-492e-8e19-f6db40bd566a.png",
      "Somente Cano - 60cm::Branco": "assets/img/shopify/SomenteCanoBranco_33cce13b-6a8a-43eb-a42e-c25925f0b4af.jpg",
      "Somente Cano - 60cm::Azul": "assets/img/shopify/SomenteCanoAzul_199cd214-c813-467e-ab16-febbc0324bf1.jpg",
      "Somente Cano - 60cm::Marrom Claro": "assets/img/shopify/somente-cano-60cm_f8423987-a950-424a-9d80-679e41447737.png",
      "Somente Cano - 70cm::Branco": "assets/img/shopify/SomenteCanoBranco_a9bf3d69-5ee0-47cd-bf79-35b6ca4913ee.jpg",
      "Somente Cano - 70cm::Azul": "assets/img/shopify/SomenteCanoAzul_5d4b0b05-fe5e-4b96-9832-942683d50475.jpg",
      "Somente Cano - 70cm::Marrom Claro": "assets/img/shopify/somente-cano-70cm_bcfbc84d-03ad-489d-87fa-50f969953709.png",
      "Somente Cano - 80cm::Branco": "assets/img/shopify/SomenteCanoBranco_bcf0533f-1e0a-4270-8026-c49a3ac524e4.jpg",
      "Somente Cano - 80cm::Azul": "assets/img/shopify/SomenteCanoAzul_307f4a48-a16e-4dd7-9b86-82a35db89632.jpg",
      "Somente Cano - 80cm::Marrom Claro": "assets/img/shopify/somente-cano-30cm_e136635e-c403-47ce-a25a-524284107c07.png",
      "Somente Cano - 100cm::Branco": "assets/img/shopify/SomenteCanoBranco_84638a37-5753-4183-a71c-301af262fb5d.jpg",
      "Somente Cano - 100cm::Azul": "assets/img/shopify/SomenteCanoAzul_60d195b3-66f6-4bad-a6fd-b1fc477a1be5.jpg",
      "Somente Cano - 100cm::Marrom Claro": "assets/img/shopify/somente-cano-60cm_f8423987-a950-424a-9d80-679e41447737.png",
      "Trava Linha Cano (Borracha)": "assets/img/shopify/trava-linha-capa.png",
      "Apoio Anzol Cano": "assets/img/shopify/apoio.png"
    },
    "description": "<a href=\"https://youtu.be/tcXANAsZPk8\" title=\"Entenda o Porta Pernada Cano\">Porta Pernada Cano</a> – escolha de maneira fácil a pernada a ser usada, nesse novo organizador de anzóis empatados o pescador tem a opção de guardar 50 ou 100 anzóis (dependendo do tamanho do anzol) nos 50 canais divididos ao redor do produto.<br data-mce-fragment=\"1\">O Porta Pernada Cano é composto por um apoio de anzol, um pedaço de cano de esgoto 50mm padrão de mercado e uma peça de borracha onde é travada a linha, o mesmo será vendido em 8 configurações diferentes 30cm, 40cm, 50cm, 60cm, 70cm, 80cm, 100cm e a opção 30/60cm onde é possível guardar pernadas de 30cm e 60cm no mesmo cano pois o Trava Linha Cano de borracha tem um conector onde é possível estender o conjunto com mais canos.<br data-mce-fragment=\"1\">O comprador pode escolher adquirir o Porta Pernada Cano completo, somente o cano já cortado na medida para 30cm, 40cm, 50cm, 60cm, 70cm, 80cm, 100cm ou comprar somente as peças que fazem sua composição o Apoio Anzol Cano ou o Trava Linha Cano (borracha).",
    "images": [
      "assets/img/shopify/cano-capa.png",
      "assets/img/shopify/30-cm-banco_24e57b07-67cb-4b0f-9828-253d4e3ec9fd.png",
      "assets/img/shopify/todos_a61a20cf-866a-4a1d-a0fa-59510ba755fd.png",
      "assets/img/shopify/30-cm-azul-regua_376cc6b4-1160-4d5c-b523-be2cbe671648.png",
      "assets/img/shopify/30-cm-banco-regua_02370db5-378e-4070-b6e9-852bbfac9cdf.png",
      "assets/img/shopify/30-e-60-branco-regua_d8f1d52e-603e-4e64-bee6-2f12e81baf32.png",
      "assets/img/shopify/40-cm-azul-regua_6495daf4-3220-434a-b994-277e00969399.png",
      "assets/img/shopify/40-cm-banco-regua_58e2bc0c-46f3-4fde-bcf8-6dbb33804f90.png",
      "assets/img/shopify/40-cm-azul-regua_d32270c8-fe09-48ef-84b3-3fa584aeb439.png",
      "assets/img/shopify/50-cm-banco-regua_53482abb-2fa1-4b44-b86b-bace6b09a6de.png",
      "assets/img/shopify/50-cm-azul-regua_5a0e8a91-19a2-41dc-ab33-cbe413896845.png",
      "assets/img/shopify/60-cm-banco-regua_e6bd7a1e-d2b3-41ed-aa2b-b6998f3431e2.png",
      "assets/img/shopify/60-cm-azul-regua_4b7c222f-13bb-4c1a-8837-d8aee716065c.png",
      "assets/img/shopify/70-cm-banco-regua_dc6de201-d58a-44d0-ad6f-dd98fb04f8b3.png",
      "assets/img/shopify/70-cm-azul-regua_637cc206-7579-4caf-9109-485de694315b.png",
      "assets/img/shopify/80-cm-banco-regua_7ff9c07c-1249-4fdc-83ae-b34b9fa570e7.png",
      "assets/img/shopify/80-cm-azul-regua_4b071c6d-019c-41b2-ab5c-7c6f7fe52006.png",
      "assets/img/shopify/100-cm-banco-regua_ec48c982-5dc9-4420-924b-acdcdb81e324.png",
      "assets/img/shopify/100-cm-azul-regua_109bc051-c339-4701-b570-6cfa3965d1ad.png",
      "assets/img/shopify/80-cm-banco-regua_71d32656-c353-440b-aedf-c83b4cce2322.png",
      "assets/img/shopify/SomenteCanoBranco_edf334b2-400f-4657-b93d-32b34b7b5256.jpg",
      "assets/img/shopify/SomenteCanoBranco_3484c864-4b72-4a56-9f2a-753a47a8b43f.jpg",
      "assets/img/shopify/SomenteCanoBranco_e0115922-fbf2-4c1c-9b44-75c48daa7a9b.jpg",
      "assets/img/shopify/SomenteCanoBranco_33cce13b-6a8a-43eb-a42e-c25925f0b4af.jpg",
      "assets/img/shopify/SomenteCanoBranco_6babf043-cb84-4d3c-a509-a71f1d22dc2d.jpg",
      "assets/img/shopify/SomenteCanoAzul_9e637403-fc0c-41ff-ad30-463aac2483d6.jpg",
      "assets/img/shopify/SomenteCanoAzul_56796aae-3372-4234-9302-ac86f289b659.jpg",
      "assets/img/shopify/SomenteCanoAzul_81c8cb18-1f3e-4158-a0d8-3e648fa9a18e.jpg",
      "assets/img/shopify/SomenteCanoBranco_96f76d3f-3fe9-435b-98f7-2337b3bf0bb5.jpg",
      "assets/img/shopify/SomenteCanoAzul_2cf372e3-b297-4a7d-b34f-4d903530be8c.jpg",
      "assets/img/shopify/SomenteCanoAzul_0b82ef60-2fcd-40e6-9e30-b77c1595346d.jpg",
      "assets/img/shopify/SomenteCanoAzul_d92759f2-0c70-41fe-8505-7695d4daf13a.jpg",
      "assets/img/shopify/SomenteCanoAzul_60d195b3-66f6-4bad-a6fd-b1fc477a1be5.jpg",
      "assets/img/shopify/SomenteCanoAzul_5d4b0b05-fe5e-4b96-9832-942683d50475.jpg",
      "assets/img/shopify/SomenteCanoAzul_199cd214-c813-467e-ab16-febbc0324bf1.jpg",
      "assets/img/shopify/SomenteCanoBranco_a9bf3d69-5ee0-47cd-bf79-35b6ca4913ee.jpg",
      "assets/img/shopify/SomenteCanoBranco_bcf0533f-1e0a-4270-8026-c49a3ac524e4.jpg",
      "assets/img/shopify/SomenteCanoBranco_84638a37-5753-4183-a71c-301af262fb5d.jpg",
      "assets/img/shopify/SomenteCanoAzul_307f4a48-a16e-4dd7-9b86-82a35db89632.jpg",
      "assets/img/shopify/30cm-marrom_4aa55bbc-ab4f-44e0-9c37-d56b04cf00f8.png",
      "assets/img/shopify/30-60cm_c7df46b8-6d6e-4564-93c0-687a0bdf4f8f.png",
      "assets/img/shopify/40cm_e44bb8d6-7be4-49cb-b370-8d82f215e5c0.png",
      "assets/img/shopify/50cm_bb8b1f4c-7afc-4b13-bbe6-338a58e701a2.png",
      "assets/img/shopify/60cm_482d05d6-f5e6-4d36-aedc-454a6a3b573b.png",
      "assets/img/shopify/70cm_6f2163e6-b02b-471b-9e4f-a3c763ca1678.png",
      "assets/img/shopify/80cm_0205724a-9fd7-4aef-95f5-389f12d25a67.png",
      "assets/img/shopify/100cm_887f5489-3aa2-4094-be68-091b21b52f17.png",
      "assets/img/shopify/somente-cano-30cm_e136635e-c403-47ce-a25a-524284107c07.png",
      "assets/img/shopify/somente-cano-40cm_e6bca2ec-d0b2-4b79-b6cf-30cf21387706.png",
      "assets/img/shopify/somente-cano-50cm_6e62cfdb-4e63-492e-8e19-f6db40bd566a.png",
      "assets/img/shopify/somente-cano-60cm_f8423987-a950-424a-9d80-679e41447737.png",
      "assets/img/shopify/somente-cano-70cm_bcfbc84d-03ad-489d-87fa-50f969953709.png",
      "assets/img/shopify/somente-cano-80cm_78f92977-f490-467b-92c2-d9fa9b1067dd.png",
      "assets/img/shopify/somente-cano-100cm_a52c9c44-de3c-40a3-990c-bda2fabe13dd.png",
      "assets/img/shopify/20cm-azul.png",
      "assets/img/shopify/marrom.png",
      "assets/img/shopify/branco.png"
    ],
    "video": "https://www.youtube.com/watch?v=6Zi37etraPI",
    "specs": {
      "Material": "Borracha premium",
      "Comprimento/Medida": "30CM"
    },
    "section": "Organização"
  },
  {
    "id": 54,
    "slug": "porta-pernada-compacto",
    "skuVariants": [{"opts": ["30cm", "Azul"], "sku": "PA12181", "price": 18.9}, {"opts": ["30cm", "Cinza"], "sku": "PP1003004", "price": 18.9}, {"opts": ["30cm", "Preto"], "sku": "PP1003007", "price": 18.9}, {"opts": ["30cm", "Violeta"], "sku": "PP1003013", "price": 18.9}, {"opts": ["50cm", "Azul"], "sku": "PA12182", "price": 28.9}, {"opts": ["50cm", "Cinza"], "sku": "PP1005004", "price": 28.9}, {"opts": ["50cm", "Preto"], "sku": "PP1005007", "price": 28.9}, {"opts": ["50cm", "Violeta"], "sku": "PP1005013", "price": 28.9}],
    "category": "Organização",
    "name": "Porta Pernada Compacto",
    "price": "a partir de R$ 18,90",
    "img": "assets/img/shopify/porta-pernada-cano-compacto-capa.jpg",
    "link": "https://chumbadas.com.br/products/porta-pernada-compacto?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "30cm",
        "R$ 18,90"
      ],
      [
        "50cm",
        "R$ 28,90"
      ]
    ],
    "swatches": [
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Cinza",
        "#94a3b8"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Violeta",
        "#7c3aed"
      ]
    ],
    "description": "<p>Porta-Pernada Compacto – O Que Era Bom Ficou Ainda Melhor!</p>\n<p>Agora a organização das suas pernadas ficou ainda mais prática e eficiente com o Porta-Pernada Compacto!</p>\n<p>Com capacidade para armazenar até 68 anzóis distribuídos em 34 divisões, ele mantém suas pernadas organizadas e sempre prontas para uso. Sua principal vantagem é o design compacto e de baixa espessura, permitindo que seja facilmente guardado em pequenos compartimentos, ao contrário do modelo tradicional tipo cano.</p>\n<p>Além disso, sua eficiência na fixação é impressionante: trava pernadas com linhas de 0,10mm a 0,60mm, garantindo segurança e praticidade na hora de armazenar seu material de pesca.</p>\n<p>Feito com material resistente e durável, o Porta-Pernada Compacto é a escolha ideal para pescadores que buscam organização, praticidade e qualidade no transporte de suas pernadas.</p>\n<p>Leve mais praticidade para a sua pescaria!</p>",
    "images": [
      "assets/img/shopify/porta-pernada-cano-compacto-capa.jpg",
      "assets/img/shopify/porta-pernada-cano-compacto-01.jpg",
      "assets/img/shopify/Porta-pernada-compacto-cinza.jpg",
      "assets/img/shopify/Porta-pernada-compacto-violeta.jpg",
      "assets/img/shopify/Porta-pernada-compacto-preto_2.jpg"
    ],
    "video": "assets/video/shopify/8c1dce1ee39c4882b74c80088adc3b80.mp4",
    "specs": {
      "Capacidade": "Armazena até 68 anzóis em 34 divisórias (Design de baixa espessura)",
      "Compatibilidade de Linhas": "Trava pernadas com linhas de 0,10mm a 0,60mm",
      "Indicação": "Organização segura e compacta de pernadas e chicotes de pesca"
    },
    "section": "Organização"
  },
  {
    "id": 59,
    "slug": "suporte-para-molinetes",
    "skuVariants": [{"opts": ["Preto"], "sku": "PA10379"}, {"opts": ["Azul"], "sku": "PA10383"}, {"opts": ["Branco"], "sku": "IPA10198"}, {"opts": ["Azul Eco"], "sku": "'740109"}, {"opts": ["Preto Eco"], "sku": "'740114"}],
    "section": "Organização",
    "category": "Organização",
    "name": "Suporte para Molinetes",
    "price": "R$ 22,00",
    "img": "assets/img/shopify/suporte-para-molinetre-capa.png",
    "link": "https://chumbadas.com.br/products/suporte-para-molinetes?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "featured": true,
    "swatches": [
      [
        "Preto",
        "#111827"
      ],
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Preto Eco",
        "#1f2937"
      ]
    ],
    "variantImageMap": {
      "::Preto": "assets/img/shopify/suporte-para-molinetes.png",
      "::Azul": "assets/img/shopify/suporte-para-molinete-azul-escuro.jpg",
      "::Branco": "assets/img/shopify/suporte-para-molinetes-branco_00804a4b-e0e1-4aa4-a119-6046485dd0f3.png",
      "::Preto Eco": "assets/img/shopify/suporte-para-molinetes-branco_ac7ae35b-75cc-423a-9bd6-e4f777e6529f.png"
    },
    "description": "O suporte de molinetes é um acessório prático e funcional, projetado para organizar e exibir seus molinetes de maneira elegante. Com capacidade para acomodar até 3 molinetes grandes ou 4 molinetes pequenos, esse suporte é perfeito para os amantes da pesca que desejam manter seus equipamentos de forma segura e acessível.<br><br>O suporte é acompanhado por duas buchas e dois parafusos, que permitem a instalação fácil e segura na parede. Com uma estrutura robusta e durável, esse suporte garante a estabilidade necessária para suportar o peso dos molinetes.<br><br>Além de sua funcionalidade prática, o suporte também possui um design atraente que adiciona um toque decorativo à parede da sala ou do quarto. Seu estilo elegante e minimalista complementa diversos ambientes, proporcionando um visual agradável enquanto mantém seus molinetes organizados e prontos para uso.<br><br>Se você é um pescador apaixonado e deseja manter seus molinetes de maneira organizada e visualmente atraente, o suporte de molinetes é a solução perfeita para você.",
    "images": [
      "assets/img/shopify/suporte-para-molinetre-capa.png",
      "assets/img/shopify/suporte-para-molinetes-montado.png",
      "assets/img/shopify/suporte-para-molinetes.png",
      "assets/img/shopify/suporte-para-molinete-azul-escuro.jpg",
      "assets/img/shopify/suporte-para-molinetes-branco_ac7ae35b-75cc-423a-9bd6-e4f777e6529f.png",
      "assets/img/shopify/suporte-para-molinetes-branco_00804a4b-e0e1-4aa4-a119-6046485dd0f3.png"
    ],
    "video": "",
    "specs": {
      "Material": "Estrutura plástica robusta e durável",
      "Capacidade": "Acomoda até 3 molinetes grandes ou 4 molinetes pequenos",
      "Conteúdo": "Acompanha 2 buchas e 2 parafusos para fixação na parede"
    }
  },
  {
    "id": 75,
    "slug": "suporte-de-vara-de-parede",
    "skuVariants": [{"opts": ["Branco"], "sku": "IPA10087"}, {"opts": ["Branco Eco"], "sku": "'730342"}],
    "category": "Organização",
    "name": "Suporte de Vara de Parede",
    "price": "R$ 42,00",
    "img": "assets/img/shopify/capa_2b51a3fb-c17b-4fe6-8a76-6656ccece2b2.png",
    "link": "https://chumbadas.com.br/products/suporte-de-vara-de-parede?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>Suporte de Varas de Parede da Chumbada Oficial</p>\n<p>Apresentamos o Suporte de Varas de Parede da Chumbada Oficial, um produto de alta qualidade fabricado com termoplástico resistente e durável. Este suporte é a solução perfeita para armazenar suas varas de pesca de forma organizada, segura e elegante.</p>\n<p>Características Principais:<br>- Material de Alta Qualidade: Fabricado com termoplástico de alta qualidade, garantindo durabilidade e resistência.<br>- Capacidade: Possui 5 compartimentos, cada um projetado para armazenar varas de uma, duas ou três partes, oferecendo versatilidade para diversos tipos de varas de pesca.<br>- Design Inovador: O suporte foi projetado para ser montado na parede ou no teto. Cada compartimento possui uma curvatura específica que assegura que os caniços fiquem guardados de maneira segura, evitando danos.<br>- Conjunto Completo: O Suporte de Varas é composto por um par de peças, lado direito e esquerdo, proporcionando um acabamento impecável com os parafusos escondidos na parte interna, onde as varas estarão armazenadas. Isso resulta em um visual limpo e agradável.<br>- Fácil Instalação: O produto acompanha 6 buchas, 6 parafusos e dois elásticos. Os elásticos são opcionais, recomendados para uso em embarcações ou veículos com cabine, proporcionando segurança extra durante o movimento.</p>\n<p> Benefícios:<br>- Segurança e Organização: Mantenha suas varas de pesca sempre organizadas e protegidas. O design curvado dos compartimentos garante que as varas fiquem firmes e seguras.<br>- Versatilidade: Ideal para ser instalado tanto na parede quanto no teto, adaptando-se facilmente ao espaço disponível em sua casa, barco ou veículo.<br>- Estética: Além de funcional, o suporte de varas também se torna um item decorativo, agregando valor ao ambiente onde está instalado.</p>\n<p>#### Uso Opcional dos Elásticos:<br>Os elásticos incluídos podem ser utilizados para adicionar uma camada extra de segurança, especialmente em ambientes que sofrem com movimentos constantes, como barcos e veículos com cabine. Eles garantem que as varas fiquem ainda mais fixas no suporte.</p>\n<p>Assista ao Nosso Vídeo:<br>Para ver o Suporte de Varas de Parede da Chumbada Oficial em ação, assista ao nosso vídeo completo no canal do YouTube Chumbada Oficial. No vídeo, mostramos o resultado do suporte instalado e como as varas ficam armazenadas. Veja como ele não só organiza suas varas de pesca, mas também adiciona um toque decorativo ao seu espaço.</p>\n<p>Adquira agora o Suporte de Varas de Parede da Chumbada Oficial e transforme a maneira como você organiza e protege suas varas de pesca!</p>\n<!---->",
    "images": [
      "assets/img/shopify/capa_2b51a3fb-c17b-4fe6-8a76-6656ccece2b2.png",
      "assets/img/shopify/suporte-de-vara-de-parede.png",
      "assets/img/shopify/02.png",
      "assets/img/shopify/03.png",
      "assets/img/shopify/04.png",
      "assets/img/shopify/05.png",
      "assets/img/shopify/06.png"
    ],
    "video": "assets/video/shopify/46bcc152bdd645929cb9df7722646899.mp4",
    "specs": {
      "Material": "Plástico de engenharia de alta densidade",
      "Aplicação": "Pesca esportiva e de competição"
    },
    "section": "Organização",
    "swatches": [
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Branco Eco",
        "#e5e7eb"
      ]
    ],
    "variantImageMap": {
      "::Branco": "assets/img/shopify/04.png",
      "::Branco Eco": "assets/img/shopify/suporte-de-vara-de-parede.png"
    }
  },
  {
    "id": 33,
    "slug": "protetor-de-bobina-p-e-g",
    "skuVariants": [{"opts": ["P - Modelo 1"], "sku": "MRev0097", "price": 6.49}, {"opts": ["P - Modelo 2"], "sku": "MRev0098", "price": 6.49}, {"opts": ["P - Modelo 3"], "sku": "MRev0099", "price": 6.49}, {"opts": ["P - Modelo 4"], "sku": "MRev0100", "price": 6.49}, {"opts": ["P - Modelo 5"], "sku": "MRev0101", "price": 6.49}, {"opts": ["P - Modelo 6"], "sku": "MRev0102", "price": 6.49}, {"opts": ["G - Modelo 1"], "sku": "MRev0074", "price": 6.49}, {"opts": ["G - Modelo 2"], "sku": "MRev0091", "price": 6.49}, {"opts": ["G - Modelo 3"], "sku": "MRev0092", "price": 6.49}, {"opts": ["G - Modelo 4"], "sku": "MRev0093", "price": 6.49}, {"opts": ["G - Modelo 5"], "sku": "MRev0094", "price": 6.49}, {"opts": ["G - Modelo 6"], "sku": "MRev2341", "price": 6.49}],
    "category": "Proteção",
    "name": "Protetor de Bobina P e G",
    "price": "R$ 6,49",
    "img": "assets/img/shopify/capa_c9a07c21-e3f8-46d1-a84c-769fe323c1fc.png",
    "link": "https://chumbadas.com.br/products/protetor-de-bobina-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P - Modelo 1",
        "R$ 6,49"
      ],
      [
        "P - Modelo 2",
        "R$ 6,49"
      ],
      [
        "P - Modelo 3",
        "R$ 6,49"
      ],
      [
        "P - Modelo 4",
        "R$ 6,49"
      ],
      [
        "P - Modelo 5",
        "R$ 6,49"
      ],
      [
        "P - Modelo 6",
        "R$ 6,49"
      ],
      [
        "G - Modelo 1",
        "R$ 6,49"
      ],
      [
        "G - Modelo 2",
        "R$ 6,49"
      ],
      [
        "G - Modelo 3",
        "R$ 6,49"
      ],
      [
        "G - Modelo 4",
        "R$ 6,49"
      ],
      [
        "G - Modelo 5",
        "R$ 6,49"
      ],
      [
        "G - Modelo 6",
        "R$ 6,49"
      ]
    ],
    "description": "Protetor de Bobina Elástico para Molinete<br><br>O Protetor de Bobina Elástico é um inovador acessório desenvolvido para entusiastas da pesca que desejam manter suas linhas de molinete protegidas, organizadas e prontas para uso. Feito com um material elástico de alta qualidade, este produto foi projetado especificamente para cuidar da linha presente na bobina do molinete, proporcionando diversos benefícios aos pescadores.<br><br>Características Principais:<br>1. Proteção Avançada: O material elástico durável do protetor envolve firmemente a bobina do molinete, protegendo a linha contra danos causados por atritos, impactos e arranhões. Isso garante que sua linha permaneça em condições ideais para garantir um desempenho de pesca excelente.<br><br>2. Transporte Seguro: Ao transportar seu equipamento de pesca, o Protetor de Bobina Elástico oferece uma camada adicional de proteção. Ele impede que a linha se solte acidentalmente da bobina durante o transporte, evitando emaranhados e possíveis problemas.<br><br>3. Proteção contra Elementos: O protetor também funciona como uma barreira eficaz contra os elementos naturais. Seja sob o sol escaldante, chuva ou umidade, o material elástico mantém a linha protegida contra os efeitos prejudiciais do clima principalmente quando não estiver em uso por muito tempo.<br><br>4. Facilita o Armazenamento do Snap: Além de cuidar da linha, o Protetor de Bobina Elástico facilita armazenar o snap que está preso ao arranque. Isso elimina a necessidade de usar a unha do carretel para prender o snap, simplificando o processo e economizando tempo.<br><br>5. Fácil de Usar: Com um design inteligente e elástico, o protetor é fácil de colocar e remover da bobina do molinete. Sua flexibilidade permite que se ajuste a uma variedade de tamanhos de molinetes, tornando-o versátil e compatível com diversos modelos.<br><br>- #PescaComMolinete<br>- #AcessóriosDePesca<br>- #ProteçãoDeLinha<br>- #EquipamentoDePesca<br>- #InovaçãoNaPesca<br>- #OrganizaçãoDeLinha<br>- #ProteçãoParaMolinete<br>- #PescaSustentável<br>- #LazerAoArLivre<br>- #TecnologiaPesqueira<br><br>O Protetor de Bobina Elástico é uma solução prática e eficiente para pescadores que desejam preservar suas linhas, garantir a segurança durante o transporte e simplificar a preparação do equipamento. Com sua durabilidade e funcionalidade, ele se torna um aliado essencial para uma experiência de pesca mais agradável e produtiva.<br>",
    "images": [
      "assets/img/shopify/capa_c9a07c21-e3f8-46d1-a84c-769fe323c1fc.png",
      "assets/img/shopify/capa-3.png",
      "assets/img/shopify/capa-2.png",
      "assets/img/shopify/tamanho.png",
      "assets/img/shopify/modelo_01.jpg",
      "assets/img/shopify/modelo_04.jpg",
      "assets/img/shopify/modelo_05.jpg",
      "assets/img/shopify/protetor_de_bobina_modelo_2_10346397-f337-48ef-a10a-32d021a8c34d.jpg",
      "assets/img/shopify/protetor_de_bobina_modelo_3_656079cc-d3a3-4234-84ff-f7e07f013e39.jpg",
      "assets/img/shopify/protetor_de_bobina_modelo_6.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Elástico de alta densidade com costura reforçada",
      "Funções": "Proteger a linha contra sol, chuva e atritos, e fixar o snap do arranque sem usar a unha do carretel",
      "Indicação": "Bobinas de molinetes de diversos tamanhos"
    },
    "section": "Proteção"
  },
  {
    "id": 85,
    "slug": "dedeira-chumbada",
    "skuVariants": [{"opts": ["Soft - P"], "sku": "PA11643", "price": 21.45}, {"opts": ["Soft - M"], "sku": "PA11642", "price": 21.45}, {"opts": ["Soft - G"], "sku": "PA11641", "price": 21.45}, {"opts": ["Hard - P"], "sku": "PA10020", "price": 21.45}, {"opts": ["Hard - M"], "sku": "PA10021", "price": 21.45}, {"opts": ["Hard - G"], "sku": "PA10022", "price": 21.45}, {"opts": ["Ultrasoft - P"], "sku": "PA11646", "price": 21.45}, {"opts": ["Ultrasoft - M"], "sku": "PA11645", "price": 21.45}, {"opts": ["Ultrasoft - G"], "sku": "PA11644", "price": 21.45}],
    "category": "Proteção",
    "name": "Dedeira",
    "price": "R$ 21,45",
    "img": "assets/img/shopify/dedeira.png",
    "link": "https://chumbadas.com.br/products/dedeira-de-protecao?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Soft - P",
        "R$ 21,45"
      ],
      [
        "Soft - M",
        "R$ 21,45"
      ],
      [
        "Soft - G",
        "R$ 21,45"
      ],
      [
        "Hard - P",
        "R$ 21,45"
      ],
      [
        "Hard - M",
        "R$ 21,45"
      ],
      [
        "Hard - G",
        "R$ 21,45"
      ],
      [
        "Ultrasoft - P",
        "R$ 21,45"
      ],
      [
        "Ultrasoft - M",
        "R$ 21,45"
      ],
      [
        "Ultrasoft - G",
        "R$ 21,45"
      ]
    ],
    "description": "<p>A Dedeira da Chumbada Oficial é o acessório ideal para proteger os dedos durante os arremessos. Disponível nas variações Soft, Hard e Ultrasoft para se adequar a sua pescaria.</p>",
    "images": [
      "assets/img/shopify/dedeira.png"
    ],
    "video": "",
    "specs": {
      "Material": "Neoprene soft / Couro sintético reforçado",
      "Variações": "Soft (Sensibilidade) | Hard (Proteção em arremesso pesado) | Ultrasoft (Conforto)",
      "Função": "Proteger o dedo indicador durante arremessos de alta potência"
    },
    "section": "Proteção"
  },
  {
    "id": 8,
    "slug": "adaptador-de-carretilha-kit-com-4",
    "skuVariants": [{"opts": ["Branco"], "sku": "IPA10197", "price": 19}, {"opts": ["Preto"], "sku": "PA12001", "price": 19}, {"opts": ["Branco Eco"], "sku": "ADP42004", "price": 19}, {"opts": ["Preto Eco"], "sku": "ADP14004", "price": 19}],
    "category": "Acessórios",
    "name": "Adaptador de Carretilha Kit com 4",
    "price": "R$ 19,00",
    "img": "assets/img/shopify/suporte-para-carretilhas-capa.png",
    "link": "https://chumbadas.com.br/products/kit-adaptador-de-carretilha?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>Adaptador para Carretilha</p>\n<p><em><strong>Este produto NÃO acompanha o suporte para molinetes.</strong></em></p>\n<p>Transforme a organização das suas carretilhas com o Adaptador para Carretilha, fornecido em conjuntos de 4 unidades. Projetado para suportar até 3 carretilhas, este adaptador é o complemento perfeito para o nosso sucesso de vendas, o Suporte de Molinetes.</p>\n<p>Versatilidade e Compatibilidade</p>\n<p>Desenvolvido com a mesma qualidade e atenção aos detalhes do Suporte de Molinetes, o Adaptador para Carretilha permite o armazenamento de diversos modelos e tamanhos de carretilhas, apoiando nas manivelas de forma segura e prática. Os adaptadores podem ser facilmente alocados em diferentes compartimentos do Suporte de Molinetes, ajustando-se ao tamanho da carretilha que será armazenada.</p>\n<p>Montagem Personalizável</p>\n<p>A montagem é extremamente flexível, permitindo que o usuário misture molinetes e carretilhas no mesmo suporte, conforme sua preferência. A recomendação é utilizar 4 Adaptadores de Carretilhas no Suporte de Molinetes, com um espaço de dois vãos livres entre eles, criando assim o espaço ideal para armazenar 3 carretilhas de maneira organizada.</p>\n<p>Estilo e Organização</p>\n<p>Além de funcional, o Suporte de Carretilhas pode se tornar um item decorativo para sua casa, mantendo suas carretilhas organizadas e prontas para uso. O Adaptador para Carretilha é a solução perfeita para pescadores que valorizam a organização e a estética dos seus equipamentos.</p>\n<p>Invista na organização dos seus equipamentos de pesca com o Adaptador para Carretilha e mantenha tudo em ordem com estilo e praticidade!</p>\n<!----><!---->",
    "images": [
      "assets/img/shopify/suporte-para-carretilhas-capa.png",
      "assets/img/shopify/suporte-para-carretilhas-01_8e0b4e41-c163-4be7-8c3d-d6720723e443.png",
      "assets/img/shopify/suporte-para-carretilhas-02_045bc35a-4013-430e-9ec8-ea46e12db27b.png",
      "assets/img/shopify/suporte-para-carretilhas-02_8eda4c7c-15c1-4ef1-9d93-2799f5843e64.png"
    ],
    "video": "assets/video/shopify/353a472db03342399ac28508784a2ccd.mp4",
    "specs": {
      "Material": "Polímero rígido resistente",
      "Conteúdo": "Kit com 4 unidades (Permite organizar até 3 carretilhas no Suporte de Molinetes)",
      "Função": "Adaptação de apoio de manivelas para armazenamento vertical no suporte padrão"
    },
    "section": "Acessórios",
    "swatches": [
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Branco Eco",
        "#e5e7eb"
      ],
      [
        "Preto Eco",
        "#1f2937"
      ]
    ],
    "variantImageMap": {
      "::Branco": "assets/img/shopify/suporte-para-carretilhas-capa.png",
      "::Preto": "assets/img/shopify/suporte-para-carretilhas-01_8e0b4e41-c163-4be7-8c3d-d6720723e443.png",
      "::Branco Eco": "assets/img/shopify/suporte-para-carretilhas-02_045bc35a-4013-430e-9ec8-ea46e12db27b.png",
      "::Preto Eco": "assets/img/shopify/suporte-para-carretilhas-02_8eda4c7c-15c1-4ef1-9d93-2799f5843e64.png"
    }
  },
  {
    "id": 11,
    "slug": "bastao-luminoso",
    "skuVariants": [{"opts": [], "sku": "PA10002", "price": 1.5}],
    "category": "Acessórios",
    "name": "Bastão Luminoso",
    "price": "R$ 1,50",
    "img": "assets/img/shopify/bastao-luminoso-capa.png",
    "link": "https://chumbadas.com.br/products/bastao-luminoso-star-light?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p><span>Bastão Luminoso para a utilização com o Star Light Sinker</span></p>\n<p><span>| 1 unidade |</span></p>",
    "images": [
      "assets/img/shopify/bastao-luminoso-capa.png",
      "assets/img/shopify/bastao-luminoso-embalagem-2.png",
      "assets/img/shopify/bastao-luminoso-embalagem_c2976b0e-ea1b-43ac-b8bc-e666795f6a92.png"
    ],
    "video": "",
    "specs": {
      "Conteúdo": "1 unidade por embalagem química",
      "Indicação": "Pescaria noturna em conjunto com o Star Light Sinker (Chumbada Luminosa)",
      "Duração": "Alta visibilidade por várias horas consecutivas"
    },
    "section": "Acessórios"
  },
  {
    "id": 12,
    "slug": "carretel-para-chicotes",
    "skuVariants": [{"opts": ["Amarelo"], "sku": "PA10234"}, {"opts": ["Azul"], "sku": "PA10224"}, {"opts": ["Laranja"], "sku": "PA10235"}, {"opts": ["Preto"], "sku": "PA10239"}, {"opts": ["Rosa"], "sku": "PA10238"}, {"opts": ["Vermelho"], "sku": "PA10381"}, {"opts": ["Cristal"], "sku": "PA11297"}, {"opts": ["Verde"], "sku": "PA11653"}],
    "category": "Acessórios",
    "name": "Carretel para Chicotes",
    "price": "R$ 1,50",
    "img": "assets/img/shopify/capa.png",
    "link": "https://chumbadas.com.br/products/carretel?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Vermelho",
        "#dc2626"
      ],
      [
        "Cristal",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Verde",
        "#16a34a"
      ]
    ],
    "description": "<span>Carretel para Chicotes de pesca, diâmetro da passagem onde o chicote será enrolado 5cm. O Carretel da Chumbada facilita o armazenamento e organização dos chicotes de pesca, </span><span>além da possibilidade de</span><span> levar o chicote montado com a pernada, pois o mesmo conta com apoios para os mesmos.</span><br><br><p>💡 <strong>Dica Chumbada:</strong> Leve também o <strong>Copo Organizador G</strong> para guardar e transportar seus carretéis com muito mais segurança e organização!</p>",
    "images": [
      "assets/img/shopify/capa.png",
      "assets/img/shopify/frente-e-costas_f45626cb-89cf-4ede-bbfa-fd4ae0ce2838.jpg",
      "assets/img/shopify/Carretel-amarelo-frente_8238485b-7928-46cd-83ee-91b9d298dfe8.png",
      "assets/img/shopify/Carretel-azul-frente_3356c20b-210c-4372-900d-ad9cae12258a.png",
      "assets/img/shopify/Carretel-laranja-Frente_e3d550e4-a8e3-434d-90b6-5dfd12b33264.png",
      "assets/img/shopify/Carretel-preto-Frente_71df2736-149a-4fec-916d-263c57806e66.png",
      "assets/img/shopify/Carretel-rosaFrente_21042522-dfd5-4fc1-9689-c9b701c7e778.png",
      "assets/img/shopify/Carretel-vermelho-costas_42cae8eb-f803-41d4-a2c9-9aaa3067f555.png",
      "assets/img/shopify/carretel-cristal-frente.jpg",
      "assets/img/shopify/Carretel-verde-frente.png"
    ],
    "video": "assets/video/shopify/392e00e1e2d94279b68674b6aa8e6ce6.mp4",
    "specs": {
      "Comprimento/Medida": "5CM",
      "Capacidade": "Até 5 Chicotes",
      "Indicação": "Pesqueiro, lago e montagens diversas"
    },
    "section": "Acessórios"
  },
  {
    "id": 14,
    "slug": "cobreno-p-m-e-g",
    "skuVariants": [{"opts": ["P", "Amarelo"], "sku": "PA10092", "price": 4.62}, {"opts": ["M", "Amarelo"], "sku": "PA10093", "price": 4.62}, {"opts": ["G", "Amarelo"], "sku": "PA10094", "price": 4.62}, {"opts": ["P", "Azul Bic"], "sku": "PA10098", "price": 4.62}, {"opts": ["M", "Azul Bic"], "sku": "PA10099", "price": 4.62}, {"opts": ["G", "Azul Bic"], "sku": "PA10100", "price": 4.62}, {"opts": ["P", "Azul Claro"], "sku": "PA10095", "price": 4.62}, {"opts": ["M", "Azul Claro"], "sku": "PA10096", "price": 4.62}, {"opts": ["G", "Azul Claro"], "sku": "PA10097", "price": 4.62}, {"opts": ["P", "Cinza"], "sku": "PA10104", "price": 4.62}, {"opts": ["M", "Cinza"], "sku": "PA10105", "price": 4.62}, {"opts": ["G", "Cinza"], "sku": "PA10106", "price": 4.62}, {"opts": ["P", "Laranja"], "sku": "PA10107", "price": 4.62}, {"opts": ["M", "Laranja"], "sku": "PA10108", "price": 4.62}, {"opts": ["G", "Laranja"], "sku": "PA10109", "price": 4.62}, {"opts": ["P", "Marrom"], "sku": "PA10089", "price": 4.62}, {"opts": ["M", "Marrom"], "sku": "PA10090", "price": 4.62}, {"opts": ["G", "Marrom"], "sku": "PA10091", "price": 4.62}, {"opts": ["P", "Preto"], "sku": "PA10110", "price": 4.62}, {"opts": ["M", "Preto"], "sku": "PA10111", "price": 4.62}, {"opts": ["G", "Preto"], "sku": "PA10112", "price": 4.62}, {"opts": ["P", "Rosa"], "sku": "PA10113", "price": 4.62}, {"opts": ["M", "Rosa"], "sku": "PA10114", "price": 4.62}, {"opts": ["G", "Rosa"], "sku": "PA10115", "price": 4.62}, {"opts": ["P", "Translúcido"], "sku": "PA10101", "price": 4.62}, {"opts": ["M", "Translúcido"], "sku": "PA10102", "price": 4.62}, {"opts": ["G", "Translúcido"], "sku": "PA10103", "price": 4.62}, {"opts": ["P", "Verde"], "sku": "PA10119", "price": 4.62}, {"opts": ["M", "Verde"], "sku": "PA10120", "price": 4.62}, {"opts": ["G", "Verde"], "sku": "PA10121", "price": 4.62}, {"opts": ["P", "Vermelho"], "sku": "PA10122", "price": 4.62}, {"opts": ["M", "Vermelho"], "sku": "PA10123", "price": 4.62}, {"opts": ["G", "Vermelho"], "sku": "PA10124", "price": 4.62}],
    "category": "Acessórios",
    "name": "Cobrenó P, M e G",
    "price": "R$ 4,62",
    "img": "assets/img/shopify/pesca-4.jpg",
    "link": "https://chumbadas.com.br/products/cobre-no-pacote-com-40?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 4,62"
      ],
      [
        "M",
        "R$ 4,62"
      ],
      [
        "G",
        "R$ 4,62"
      ]
    ],
    "swatches": [
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Azul Bic",
        "#002fa7"
      ],
      [
        "Azul Claro",
        "#38bdf8"
      ],
      [
        "Cinza",
        "#94a3b8"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Marrom",
        "#78350f"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Translúcido",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Verde",
        "#22c55e"
      ],
      [
        "Vermelho",
        "#dc2626"
      ]
    ],
    "description": "<p><span>Cobre Nó - Com esse acessório, você irá proteger o nó, que faz parte da montagem do seu sistema de pesca. O Cobre Nó irá evitar que o anzol e sujeiras, que possam existir, se enrosquem nos nós existentes e possibilitará uma ponta maior do nó, uma vez que essa ponta será coberta.</span></p>\n<div id=\"gtx-trans\" style=\"position: absolute; left: -35px; top: -20px;\">\n<div class=\"gtx-trans-icon\"></div>\n</div>",
    "images": [
      "assets/img/shopify/pesca-4.jpg",
      "assets/img/shopify/pesca-6.jpg",
      "assets/img/shopify/CobreNoVarios.jpg",
      "assets/img/shopify/TamanhosCobreNo.jpg",
      "assets/img/shopify/CobreNoAmareloP.jpg",
      "assets/img/shopify/CobreNoAzulBicP.jpg",
      "assets/img/shopify/CobreNoAzulClaroP.jpg",
      "assets/img/shopify/CobreNoBrancoP.jpg",
      "assets/img/shopify/CobreNoCinzaP.jpg",
      "assets/img/shopify/CobreNoLaranjaP.jpg",
      "assets/img/shopify/CobreNoMarromP.jpg",
      "assets/img/shopify/CobreNoRosaP.jpg",
      "assets/img/shopify/CobreNoVerdeClaroP.jpg",
      "assets/img/shopify/CobreNoVerdeEscuroP.jpg",
      "assets/img/shopify/CobreNoVermelhoP.jpg",
      "assets/img/shopify/CobreNoAmareloM.jpg",
      "assets/img/shopify/CobreNoAzulBicM.jpg",
      "assets/img/shopify/CobreNoAzulClaroM.jpg",
      "assets/img/shopify/CobreNoBrancoM.jpg",
      "assets/img/shopify/CobreNoCinzaM.jpg",
      "assets/img/shopify/CobreNoLaranjaM.jpg",
      "assets/img/shopify/CobreNoMarromM.jpg",
      "assets/img/shopify/CobreNoRosaM.jpg",
      "assets/img/shopify/CobreNoVerdeClaroM.jpg",
      "assets/img/shopify/CobreNoVerdeEscuroM.jpg",
      "assets/img/shopify/CobreNoVermelhoM.jpg",
      "assets/img/shopify/CobreNoAmareloG.jpg",
      "assets/img/shopify/CobreNoAzulBicG.jpg",
      "assets/img/shopify/CobreNoAzulClaroG.jpg",
      "assets/img/shopify/CobreNoBrancoG.jpg",
      "assets/img/shopify/CobreNoCinzaG.jpg",
      "assets/img/shopify/CobreNoLaranjaG.jpg",
      "assets/img/shopify/CobreNoMarromG.jpg",
      "assets/img/shopify/CobreNoRosaG.jpg",
      "assets/img/shopify/CobreNoVerdeClaroG.jpg",
      "assets/img/shopify/CobreNoVerdeEscuroG.jpg",
      "assets/img/shopify/CobreNoVermelhoG.jpg",
      "assets/img/shopify/CobreNoPretoP.jpg",
      "assets/img/shopify/CobreNoPretoM.jpg",
      "assets/img/shopify/CobreNoPretoG.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Borracha termoplástica flexível",
      "Função": "Proteger o nó da montagem contra enroscos de anzol, acúmulo de sujeira e permitir ponta de nó maior",
      "Indicação": "Conexões de snaps, destorcedores e líderes"
    },
    "section": "Acessórios"
  },
  {
    "id": 17,
    "slug": "elastricot-150m",
    "skuVariants": [{"opts": ["Fino"], "sku": "PA0018"}, {"opts": ["Extra Fino"], "sku": "PA0019"}, {"opts": ["Extra Fino 100m"], "sku": "PA0017", "price": 1.99}],
    "category": "Acessórios",
    "name": "Elastricot 150m",
    "price": "R$ 2,30",
    "img": "assets/img/shopify/elastricot-capa.png",
    "link": "https://chumbadas.com.br/products/elastricot?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      ["Fino", "R$ 2,30"],
      ["Extra Fino", "R$ 2,30"],
      [
        "Extra Fino 100m",
        "R$ 1,99"
      ]
    ],
    "description": "<p>O elastricot é uma linha elástica muito fina utilizada nas pescarias para fixar melhor a isca possibilitando melhores arremessos sem a perda das mesmas, a medida que o pescador enrola a linha elástica em torno da isca a mesma vai ficando amarrada sem a necessidade de um nó para finalizar.</p>",
    "images": [
      "assets/img/shopify/elastricot-capa.png",
      "assets/img/shopify/elastricotextrafino.jpg",
      "assets/img/shopify/elastricotfino.jpg"
    ],
    "video": "assets/video/shopify/a16a04dcae884b1aa6ce969b1d6a2f52.mp4",
    "specs": {
      "Material": "Elastômero elástico ultra fino de alta elasticidade",
      "Metragem": "150 metros",
      "Função": "Fixar e amarrar iscas moles (corrupto, camarão, lula) sem a necessidade de nós finais"
    },
    "section": "Acessórios"
  },
  {
    "id": 22,
    "slug": "iscador-preto-ou-cristal",
    "skuVariants": [{"opts": ["Preto"], "sku": "PA10066"}, {"opts": ["Cristal"], "sku": "PA11459"}, {"opts": ["Preto sem embalagem"], "sku": "", "price": 9.77, "atacado": [9.77, 273.8, 886.91, 7839.5]}, {"opts": ["Cristal sem embalagem"], "sku": "", "price": 9.77, "atacado": [9.77, 273.8, 886.91, 7839.5]}],
    "category": "Acessórios",
    "name": "Iscador Preto ou Cristal",
    "price": "R$ 12,87",
    "img": "assets/img/shopify/capa_80941e6b-848a-48e4-85b3-6c626c50a41c.png",
    "link": "https://chumbadas.com.br/products/iscador?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Preto",
        "R$ 12,87"
      ],
      [
        "Cristal",
        "R$ 12,87"
      ],
      [
        "Preto sem embalagem",
        "R$ 9,77"
      ],
      [
        "Cristal sem embalagem",
        "R$ 9,77"
      ]
    ],
    "description": "<p><span>Esse iscador produzido e desenhado pela Chumbada, pode ser utilizado tanto para iscar corrupto, quanto para iscar camarão, de forma prática e profissional. </span></p><p><b>Agora também sem embalagem:</b> R$ 3,10 a menos por unidade (R$ 9,77 avulso), nas cores Preto e Cristal.</p>",
    "images": [
      "assets/img/shopify/capa_80941e6b-848a-48e4-85b3-6c626c50a41c.png",
      "assets/img/shopify/iscador.png",
      "assets/img/shopify/iscador-transparente.png"
    ],
    "video": "assets/video/shopify/df63e0ebdb784b49b1dd9898641b2663.mp4",
    "specs": {
      "Material": "Inox rígido de alta durabilidade e cabo anatômico",
      "Aplicação": "Iscagem prática e profissional de corrupto e camarão",
      "Indicação": "Pesca de praia e costão"
    },
    "section": "Acessórios"
  },
  {
    "id": 23,
    "slug": "iscador-agulhao",
    "skuVariants": [{"opts": [], "sku": "PA10189", "price": 20}],
    "category": "Acessórios",
    "name": "Iscador Agulhão",
    "price": "R$ 20,00",
    "img": "assets/img/shopify/Agulhao.png",
    "link": "https://chumbadas.com.br/products/iscador-agulhao?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>Iscador Agulhão – Iscador reforçado confeccionado em inox rígido, não enferruja e cabo termoplástico de engenharia, evitando que o cheiro da isca fique penetrado no mesmo, super resistente, a agulha não escapa do cabo.<br>Muito utilizado para iscar sardinhas inteiras, em pedaços ou mesmo outras iscas como por exemplo lulas. O Iscador Agulhão possui uma ponta altamente penetrante capaz de iscar sardinhas até mesmo congeladas.<br>Modo de usar – espete o Iscador Agulhão no rabo da sardinha e desça a ponta da agulha até a boca da mesma, engate o encastoado no rasgo existente da agulha e suba puxando o cabo de aço do encastoado até o final da sardinha.</p>",
    "images": [
      "assets/img/shopify/Agulhao.png"
    ],
    "video": "assets/video/shopify/df63e0ebdb784b49b1dd9898641b2663.mp4",
    "specs": {
      "Material": "Inox rígido de alta rigidez (não entorta) e cabo termoplástico de engenharia",
      "Uso": "Iscagem de sardinhas inteiras, em pedaços, ou lulas",
      "Diferenciais": "Ponta altamente penetrante para iscas congeladas, agulha fixa de alta durabilidade"
    },
    "section": "Acessórios"
  },
  {
    "id": 24,
    "slug": "iscador-duplo-branco-ou-cristal",
    "alwaysVisibleImages": ["assets/img/shopify/iscador-preto.png"],
    "skuVariants": [{"opts": ["Cristal"], "sku": "PA11460"}, {"opts": ["Preto"], "sku": "WPA2679"}, {"opts": ["Branco"], "sku": "PA10385"}],
    "category": "Acessórios",
    "name": "Iscador Duplo Branco ou Cristal",
    "price": "R$ 14,70",
    "img": "assets/img/shopify/iscador-duplo-capa.png",
    "link": "https://chumbadas.com.br/products/iscador-duplo?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Cristal",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Branco",
        "#f8fafc"
      ]
    ],
    "description": "<span data-mce-fragment=\"1\">Esse Iscador Duplo produzido e desenhado pela Chumbada, pode ser utilizado tanto para iscar corrupto, quanto para iscar camarão, de forma prática e profissional. </span>",
    "images": [
      "assets/img/shopify/iscador-duplo-capa.png",
      "assets/img/shopify/iscador-duplo.png",
      "assets/img/shopify/iscador-duplo-foto-transparente.png",
      "assets/img/shopify/iscador-preto.png"
    ],
    "video": "assets/video/shopify/0800a917dc464f3cad93e5d756271c2c.mp4",
    "specs": {
      "Material": "Inox rígido duplo e cabo anatômico",
      "Aplicação": "Iscagem prática e profissional de corrupto e camarão",
      "Diferencial": "Hastes duplas que auxiliam na sustentação da isca mole"
    },
    "section": "Acessórios"
  },
  {
    "id": 25,
    "slug": "carretel-retangular",
    "skuVariants": [{"opts": ["Preto Eco"], "sku": "700601140140", "price": 0.49}, {"opts": ["Azul Eco"], "sku": "700601090140", "price": 0.49}, {"opts": ["Azul"], "sku": "70060108000140", "price": 0.65}, {"opts": ["Preto"], "sku": "70060109020140", "price": 0.65}],
    "category": "Acessórios",
    "name": "Carretel Retangular",
    "price": "a partir de R$ 0,49",
    "img": "assets/img/shopify/carretel_retangular_preto.jpg",
    "link": "https://chumbadas.com.br/products/carretel-retangular?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Preto Eco",
        "R$ 0,49"
      ],
      [
        "Azul Eco",
        "R$ 0,49"
      ],
      [
        "Azul",
        "R$ 0,65"
      ],
      [
        "Preto",
        "R$ 0,65"
      ]
    ],
    "variantImageMap": {
      "Preto Eco": "assets/img/shopify/carretel_retangular_preto.jpg",
      "Preto": "assets/img/shopify/carretel_retangular_preto.jpg",
      "Azul": "assets/img/shopify/carretel_retangular_1.jpg"
    },
    "description": "<p><span data-sheets-root=\"1\">Carretel Retangular<br><br>O Carretel Retangular é um organizador simples, prático e indispensável para o pescador que gosta de ter tudo pronto para a hora da pescaria. Ideal para chicotes de pesqueiro, lago e outras montagens, ele permite enrolar e armazenar o chicote já no tamanho ideal, deixando tudo muito mais organizado e fácil de usar.<br><br>Com ele, o pescador pode deixar a montagem completa preparada, com boia, anzol e até chumbada, quando necessário, facilitando muito na hora de trocar o conjunto e voltar rapidamente para a água. É a solução perfeita para quem busca agilidade, organização e praticidade na pescaria.<br><br>Compacto e eficiente, o Carretel Retangular ajuda a evitar embolos, protege a montagem e mantém seus chicotes sempre prontos para uso. Um acessório simples, mas que faz toda a diferença no dia a dia do pescador.<br><br>Também contamos com a versão em material Eco, produzida a partir do reaproveitamento de peças que apresentaram falhas no processo produtivo. Esse reaproveitamento não compromete a qualidade do produto, ajuda a reduzir desperdícios dentro da empresa e ainda proporciona um preço mais acessível, unindo economia, eficiência e aproveitamento inteligente de material.<br></span></p>",
    "images": [
      "assets/img/shopify/carretel_retangular_1.jpg",
      "assets/img/shopify/carretel_retangular.jpg",
      "assets/img/shopify/carretel_retangular_preto.jpg"
    ],
    "video": "assets/video/shopify/5d443f6d217242fbb2607ae3606b835c.mp4",
    "specs": {
      "Capacidade": "Até 5 Chicotes",
      "Indicação": "Pesqueiro, lago e montagens diversas"
    },
    "section": "Acessórios"
  },
  {
    "id": 26,
    "slug": "micro-snap-cobre-no-m",
    "skuVariants": [{"opts": ["10 unidades de cada", "Amarelo"], "sku": "PA10278", "price": 4.36}, {"opts": ["10 unidades de cada", "Azul Bic"], "sku": "PA10279", "price": 4.36}, {"opts": ["10 unidades de cada", "Azul Claro"], "sku": "PA10280", "price": 4.36}, {"opts": ["10 unidades de cada", "Cinza"], "sku": "PA10281", "price": 4.36}, {"opts": ["10 unidades de cada", "Laranja"], "sku": "PA10282", "price": 4.36}, {"opts": ["10 unidades de cada", "Marrom"], "sku": "PA10283", "price": 4.36}, {"opts": ["10 unidades de cada", "Rosa"], "sku": "PA10285", "price": 4.36}, {"opts": ["10 unidades de cada", "Translúcido"], "sku": "PA10286", "price": 4.36}, {"opts": ["10 unidades de cada", "Verde"], "sku": "PA10288", "price": 4.36}, {"opts": ["10 unidades de cada", "Vermelho"], "sku": "PA10289", "price": 4.36}],
    "category": "Acessórios",
    "name": "Micro Snap + Cobre Nó M",
    "price": "R$ 4,36",
    "img": "assets/img/shopify/snap-mais-cobre-no-capa.png",
    "link": "https://chumbadas.com.br/products/kit-micro-snap-cobre-no-m-10-unidades-de-cada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "10 unidades de cada",
        "R$ 4,36"
      ]
    ],
    "swatches": [
      [
        "Amarelo",
        "#facc15"
      ],
      [
        "Azul Bic",
        "#002fa7"
      ],
      [
        "Azul Claro",
        "#38bdf8"
      ],
      [
        "Cinza",
        "#94a3b8"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Marrom",
        "#78350f"
      ],
      [
        "Rosa",
        "#ec4899"
      ],
      [
        "Translúcido",
        "rgba(255,255,255,0.4)"
      ],
      [
        "Verde",
        "#22c55e"
      ],
      [
        "Vermelho",
        "#dc2626"
      ]
    ],
    "description": "<p>Snap Chumbada e Cobre Nó a união perfeita entre praticidade e segurança, o Snap Chumbada possui uma ponta arredondada facilitando o movimento entre a Chumbada e o chicote de pesca.</p>",
    "images": [
      "assets/img/shopify/snap-mais-cobre-no-capa.png",
      "assets/img/shopify/snap-mais-cobre-no-amarelo.png",
      "assets/img/shopify/snap-mais-cobre-no-verde-escuro.png",
      "assets/img/shopify/snap-mais-cobre-no-vermelho.png",
      "assets/img/shopify/snap-mais-cobre-no-azul.png",
      "assets/img/shopify/snap-mais-cobre-no-azul-claro.png",
      "assets/img/shopify/snap-mais-cobre-no-cinza.png",
      "assets/img/shopify/snap-mais-cobre-no-laranja.png",
      "assets/img/shopify/snap-mais-cobre-no-marrom.png",
      "assets/img/shopify/snap-mais-cobre-no-preto.png",
      "assets/img/shopify/snap-mais-cobre-no-rosa.png",
      "assets/img/shopify/snap-mais-cobre-no-translucido.png",
      "assets/img/shopify/snap-mais-cobre-no-verde.png"
    ],
    "video": "assets/video/shopify/618e4f454f004aa5b055dc9ab0df67cf.mp4",
    "specs": {
      "Material": "Aço inoxidável de alta resistência e protetor Cobrenó termoplástico",
      "Indicação": "Conexão rápida de chumbadas leves com proteção de nó",
      "Função": "Troca de chumbada rápida e proteção contra algas e sujeiras"
    },
    "section": "Acessórios"
  },
  {
    "id": 29,
    "slug": "pipa-kit-com-2",
    "skuVariants": [{"opts": [], "sku": "PA10065", "price": 6}],
    "category": "Acessórios",
    "name": "Pipa Kit com 2",
    "price": "R$ 6,00",
    "img": "assets/img/shopify/pipa-capa-3.png",
    "link": "https://chumbadas.com.br/products/pipa?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p><span>🎣NÃO PERCA MAIS O SEU MATERIAL NOS ENROSCOS🎣</span><br><span>-------------------------------------------------------------</span><br><span>▪️ Esse acessório da Chumbada Oficial, vai fazer seu equipamento flutuar sobre o fundo, não deixando a chumbada ir arrastando no fundo durante o recolhimento.</span><br><br><span>▪️ A Pipa funciona com a hidrodinâmica causada no recolhimento, fazendo assim a Pipa subir para a superfície.</span><br><br><span>▪️ \"Mas funciona mesmo?\" - SIMMM!! Testado e aprovado por grandes nomes da pesca, e também tem vídeo no YouTube da Pipa funcionando</span><br></p>",
    "images": [
      "assets/img/shopify/pipa-capa-3.png",
      "assets/img/shopify/Pipa-2unidades_6594cf33-b024-4508-a790-f39667ed2a69.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Plástico leve de alta flutuabilidade e asas aerodinâmicas",
      "Função": "Fazer a chumbada flutuar acima do fundo durante o recolhimento rápido, evitando enroscos",
      "Conteúdo": "Kit com 2 pipas de flutuação"
    },
    "section": "Acessórios"
  },
  {
    "id": 35,
    "slug": "resgata-isca",
    "skuVariants": [{"opts": [], "sku": "PA10226", "price": 59}],
    "category": "Acessórios",
    "name": "Resgata Isca",
    "price": "R$ 59,00",
    "img": "assets/img/shopify/resgata-isca-capa.png",
    "link": "https://chumbadas.com.br/products/resgata-isca?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "Novo Resgata Isca da Chumbada Oficial, item essencial em sua caixa de pesca, não perca mais iscas em enroscos como galhos e pedras.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Fácil manuseio, não há a necessidade de cortar a linha, basta passar a linha no olhal central e descer o Resgata Isca até onde a isca se encontra travada, as correntes irão se enrolar na garateia, puxe, firmemente, e pronto, sua isca estará pronta para outra.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Carretel de borracha ideal para deixar livre no piso do barco evitando batidas, 20 metros de corda altamente resistente.",
    "images": [
      "assets/img/shopify/resgata-isca-capa.png",
      "assets/img/shopify/demostracao.png",
      "assets/img/shopify/resgata-isca-foto-nova.png"
    ],
    "video": "assets/video/shopify/d831c09b11ab4d2fbba842e2e78cf629.mp4",
    "specs": {
      "Material": "Borracha premium",
      "Comprimento/Medida": "20 METROS"
    },
    "section": "Acessórios"
  },
  {
    "id": 37,
    "slug": "saca-anzol-de-competicao-inox",
    "skuVariants": [{"opts": ["Nano"], "sku": "PA11296", "price": 24}, {"opts": ["Micro"], "sku": "PA10072", "price": 24}, {"opts": ["P"], "sku": "PA10073", "price": 24}, {"opts": ["M"], "sku": "PA10074", "price": 24}],
    "category": "Acessórios",
    "name": "Saca Anzol de Competição Inox",
    "price": "R$ 24,00",
    "img": "assets/img/shopify/Saca-Anzol-Competition-capa_f4985360-73f3-45d0-83ef-2f0eb7b5515f.png",
    "link": "https://chumbadas.com.br/products/saca-anzol-de-competicao?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Nano",
        "R$ 24,00"
      ],
      [
        "Micro",
        "R$ 24,00"
      ],
      [
        "P",
        "R$ 24,00"
      ],
      [
        "M",
        "R$ 24,00"
      ]
    ],
    "description": "<p>O Saca Anzol de Competição é um acessório indispensável para pescadores que priorizam segurança, eficiência e praticidade em suas atividades. Fabricado com materiais de altíssima qualidade, ele combina a força e a resistência do termoplástico de engenharia com a durabilidade e a confiabilidade do aço inoxidável, resultando em um produto que não enferruja e não quebra, mesmo sob uso intenso em condições adversas.<br>Cada unidade é produzida com atenção máxima aos detalhes. A ponta do Saca Anzol de Competição é artesanalmente afiada e entortada, todos são testados individualmente garantindo que cada um funcione com a linha ideal mencionada garantindo precisão e eficácia ao retirar anzóis. O Saca Anzol de Competição é oferecido em 4 tamanhos NANO (ideal para linhas de até 0,23mm), MICRO (ideal para linhas de até 0,30 mm) PEQUENO (ideal para linhas de até 0,40mm) e MÉDIO para linhas de até 0,45mm). A escolha do tamanho do Saca Anzol está muito relacionado com o tipo de pescaria tamanho de peixe e tamanho de anzol. Fique atento se o anzol possui haste com olhal ( ideal usar tamanhos Pequeno e Médio ) ou haste com pata ( neste caso a atenção será somente para a espessura da linha e tamanho de anzol ).<br>Além disso, seu processo de fabricação exclusivo garante que o aço inox fique perfeitamente integrado ao termoplástico, eliminando qualquer risco de desprendimento durante o uso. Esse cuidado especial não apenas prolonga a vida útil do produto, mas também maximiza a segurança e a confiança do pescador.<br>O Saca Anzol de Competição é uma ferramenta projetada para situações onde o uso das mãos não é possível ou indicado. Seja por questões de segurança, como no caso de peixes com dentição perigosa, ou por necessidade, quando o anzol é profundamente engolido e não pode ser retirado de forma convencional, esta ferramenta se torna necessária. Em muitos casos, o uso de um acessório como este é o único meio de retirar o anzol sem causar maiores danos ao peixe ou ao pescador.<br>Compacto e leve, o Saca Anzol de Competição é fácil de transportar, podendo ser transportado junto com outros equipamentos de pesca sem ocupar espaço significativo. Essa portabilidade faz dele o companheiro ideal para todas as modalidades de pesca, com destaque especial para a pesca de praia , onde sua praticidade e funcionalidade se destacam ainda mais.<br>Mais do que apenas um acessório, o Saca Anzol de Competição é uma ferramenta de alta performance, pensada para atender às necessidades dos pescadores mais exigentes. Sua resistência, precisão e design ergonômico garantem uma experiência de uso excepcional. Seja você um iniciante ou um pescador experiente, ter um Saca Anzol de Competição em seu kit é sinônimo de estar preparado para qualquer situação, com segurança e eficiência ao alcance das mãos.</p>",
    "images": [
      "assets/img/shopify/Saca-Anzol-Competition-capa_f4985360-73f3-45d0-83ef-2f0eb7b5515f.png",
      "assets/img/shopify/Saca-Anzol-Competition-Micro.png",
      "assets/img/shopify/Saca-Anzol-Competition-P.png",
      "assets/img/shopify/Saca-Anzol-Competition-Micro_bd410a0a-68e9-4443-b6cb-814dbcb9e503.png",
      "assets/img/shopify/Saca-Anzol-Competition-P_0e8def94-84bc-4cac-be79-cf9ff411cfcb.png",
      "assets/img/shopify/Saca-Anzol-Competition-M.png",
      "assets/img/shopify/Saca-anzol-competicao-P-Cinza.png",
      "assets/img/shopify/Saca-anzol-competicao-M-Preto.png",
      "assets/img/shopify/Saca-anzol-competicao-nano-cristal.png",
      "assets/img/shopify/saca-anzol-nano-embalagem.png"
    ],
    "video": "assets/video/shopify/c833d8cb432a4adf91c3016d36320c34.mp4",
    "specs": {
      "Material": "Aço Inox",
      "Conteúdo": "1 Unidade"
    },
    "section": "Acessórios"
  },
  {
    "id": 38,
    "slug": "saca-anzol-desembuchador",
    "skuVariants": [{"opts": ["P"], "sku": "PA10043", "price": 8.4}, {"opts": ["M"], "sku": "PA10044", "price": 8.4}, {"opts": ["G"], "sku": "PA10045", "price": 8.4}, {"opts": ["Kit P, M, G"], "sku": "PA10046", "price": 20.16}],
    "category": "Acessórios",
    "name": "Saca Anzol / Desembuchador",
    "price": "a partir de R$ 8,40",
    "img": "assets/img/shopify/SacaAnzol_cf57ff93-89b8-4472-a515-639ffbe6871a.jpg",
    "link": "https://chumbadas.com.br/products/saca-anzol-desembuchador?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 8,40"
      ],
      [
        "M",
        "R$ 8,40"
      ],
      [
        "G",
        "R$ 8,40"
      ],
      [
        "Kit P, M, G",
        "R$ 20,16"
      ]
    ],
    "description": "<p>Praticidade e Eficiência e ótimo Custo Benefício<br>O Saca Anzol é o acessório indispensável para pescadores que buscam praticidade e eficiência. Fabricado em plástico de alta qualidade, ele foi desenvolvido especialmente para facilitar a retirada do anzol quando o peixe engole profundamente, preservando a integridade do equipamento e, sempre que possível, do peixe.<br>Ideal para pescarias de praia , este desembuchador combina eficiência e custo-benefício , sendo leve, resistente e acessível. Disponível em três tamanhos – pequeno, médio e grande –, ele atende às necessidades de diferentes tipos de pesca e espécies de peixes. Para maior conveniência, oferecemos também o kit completo com os três tamanhos, garantindo que você esteja preparado para qualquer situação.<br>Escolha o Saca Anzol / Desembuchador e torne suas pescarias ainda mais produtivas e práticas!</p>",
    "images": [
      "assets/img/shopify/SacaAnzol_cf57ff93-89b8-4472-a515-639ffbe6871a.jpg",
      "assets/img/shopify/1125_-_foto_-_saca_anzol_1.jpg",
      "assets/img/shopify/1125_-_foto_-_saca_anzol_2.jpg",
      "assets/img/shopify/1125_-_foto_-_saca_anzol_3.jpg",
      "assets/img/shopify/1125_-_foto_-_saca_anzol_4.jpg",
      "assets/img/shopify/SacaAnzol-G_f9098de5-7f97-4f05-87f2-6f1cb934b110.jpg",
      "assets/img/shopify/SacaAnzol-M_6afbf618-aaa7-4dee-85f1-537baecb4c1d.jpg",
      "assets/img/shopify/SacaAnzol-P_23371b65-d873-4c3b-89a6-8b0d25c12ef4.jpg",
      "assets/img/shopify/SacaAnzol-Kit.jpg"
    ],
    "video": "assets/video/shopify/c833d8cb432a4adf91c3016d36320c34.mp4",
    "specs": {
      "Material": "Plástico rígido de engenharia leve e resistente",
      "Tamanhos": "Disponível em P, M, G ou no Kit Completo com os 3 tamanhos",
      "Função": "Retirar anzóis profundos de forma rápida e segura sem machucar o peixe ou perder a linha"
    },
    "section": "Acessórios"
  },
  {
    "id": 42,
    "slug": "agulha-de-tarrafa",
    "skuVariants": [{"opts": ["15cm", "Azul"], "sku": "PA10438", "price": 3.5}, {"opts": ["15cm", "Branco"], "sku": "PA10481", "price": 3.5}, {"opts": ["20cm", "Azul"], "sku": "PA10437", "price": 3.85}, {"opts": ["20cm", "Branco"], "sku": "PA10482", "price": 3.85}],
    "category": "Acessórios",
    "name": "Agulha de Tarrafa",
    "price": "a partir de R$ 3,50",
    "img": "assets/img/shopify/agulha-capa.png",
    "link": "https://chumbadas.com.br/products/agulha-de-tarrafa?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "15cm",
        "R$ 3,50"
      ],
      [
        "20cm",
        "R$ 3,85"
      ]
    ],
    "swatches": [
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Azul",
        "#2563eb"
      ]
    ],
    "description": "A Agulha de Tarrafa da Chumbada Oficial foi meticulosamente projetada para atender às necessidades dos pescadores que valorizam a confecção artesanal de tarrafas de pesca. Com um material especial de alta qualidade, esta agulha representa uma revolução no processo de montagem, garantindo que o nylon fique firmemente enrolado sem o risco de escapar, mesmo quando exposto a movimentos bruscos ou quedas acidentais.<br><br>Construída com dedicação e conhecimento, a Agulha de Tarrafa da Chumbada Oficial se destaca por sua capacidade única de melhorar significativamente a eficiência e a confiabilidade da confecção de tarrafas. O material escolhido para sua fabricação oferece resistência excepcional, garantindo que a agulha suporte as demandas das atividades de pesca mais exigentes.<br><br>Uma das características mais notáveis dessa agulha é sua habilidade de manter o nylon de maneira segura e firme, simplificando o processo de montagem artesanal. Os pescadores não precisam mais se preocupar com desenrolamentos acidentais ou interrupções no processo de confecção. Com a Agulha de Tarrafa da Chumbada Oficial, a criação de tarrafas se torna uma atividade suave e sem complicações.<br><br>Ao escolher a Agulha de Tarrafa da Chumbada Oficial, você está optando por um produto que reflete o compromisso da marca em oferecer ferramentas de qualidade excepcional para os entusiastas da pesca artesanal. Prepare-se para aprimorar suas técnicas de confecção de tarrafas e desfrutar de uma experiência de pesca mais gratificante com esta agulha inovadora e confiável.",
    "images": [
      "assets/img/shopify/agulha-capa.png",
      "assets/img/shopify/capa.png",
      "assets/img/shopify/15-20ccm.png",
      "assets/img/shopify/15cm.png",
      "assets/img/shopify/20cm.png"
    ],
    "video": "",
    "specs": {
      "Material": "Plástico especial flexível de alta resistência",
      "Diferencial": "Desenho que segura o nylon firmemente sem escorregar em movimentos bruscos",
      "Indicação": "Confecção e reparos artesanais de tarrafas e redes de pesca"
    },
    "section": "Acessórios"
  },
  {
    "id": 50,
    "slug": "alicate-de-pesca",
    "skuVariants": [{"opts": ["Amarelo Neon", "Amarelo Neon"], "sku": "70020706", "price": 6.9}, {"opts": ["Glow (brilha no escuro)", "Glow (brilha no escuro)"], "sku": "70020815", "price": 7.9}, {"opts": ["Laranja", "Laranja"], "sku": "PA10430", "price": 6.9}],
    "category": "Acessórios",
    "name": "Alicate de Pesca",
    "price": "a partir de R$ 6,90",
    "img": "assets/img/shopify/alicate-capa.png",
    "link": "https://chumbadas.com.br/products/alicate-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Amarelo Neon",
        "R$ 6,90"
      ],
      [
        "Glow (brilha no escuro)",
        "R$ 7,90"
      ],
      [
        "Laranja",
        "R$ 6,90"
      ]
    ],
    "swatches": [
      [
        "Amarelo Neon",
        ""
      ],
      [
        "Glow (brilha no escuro)",
        ""
      ],
      [
        "Laranja",
        ""
      ]
    ],
    "description": "<p>Conheça o Alicate de Pesca da Chumbada Oficial!<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Amantes da pesca, a espera acabou! Apresentamos a vocês o nosso lançamento incrível: o Alicate de Pesca Chumbada. Prepare-se para uma experiência de pesca mais segura e eficiente do que nunca!<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Detalhes que Fazem a Diferença: <br data-mce-fragment=\"1\">Feito com um material especial e resistente, o alicate é sua ferramenta confiável para lidar com iscas que possuem garateias. Chega de arriscar suas mãos! Com o nosso alicate, você estará sempre no controle, mesmo quando o peixe decidir dar uma balançada no momento de segura-lo ainda com isca.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Design Inteligente e Eficaz:<br data-mce-fragment=\"1\">O alicate possui um design inteligente, permitindo que você remova facilmente as garateias da isca de forma precisa e sem machucar o peixe. Sua cor laranja vibrante não é apenas estilosa, mas também garante visibilidade mesmo nas condições mais desafiadoras à beira da água.<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Não Deixe a Emoção se Transformar em Risco:<br data-mce-fragment=\"1\">Nós entendemos que a emoção de pegar um peixe pode ser irresistível, mas sua segurança é primordial. Com o nosso alicate, você estará protegido contra acidentes desagradáveis com garateias pontiagudas. É hora de aproveitar cada captura sem preocupações!<br data-mce-fragment=\"1\"><br data-mce-fragment=\"1\">Não deixe esse lançamento escapar das suas mãos. Eleve suas aventuras de pesca a um novo patamar com o Alicate de Pesca Chumbada Oficial. <br data-mce-fragment=\"1\"></p>",
    "images": [
      "assets/img/shopify/alicate-capa.png",
      "assets/img/shopify/alicate2.png",
      "assets/img/shopify/alicate.jpg",
      "assets/img/shopify/alicate_glow.jpg"
    ],
    "video": "assets/video/shopify/39b1ccbd5af54293baa9aa65e95b4ef3.mp4",
    "specs": {
      "Material": "Liga metálica de alta resistência revestida e pegada plástica",
      "Cor": "Laranja vibrante (Fácil localização à beira d'água)",
      "Função": "Remoção segura de garateias e anzóis de iscas artificiais ou naturais, protegendo as mãos"
    },
    "section": "Acessórios"
  },
  {
    "id": 55,
    "slug": "ima-fix",
    "skuVariants": [{"opts": [], "sku": "PA12140", "price": 41.4}],
    "category": "Acessórios",
    "name": "Imã Fix",
    "price": "R$ 41,40",
    "img": "assets/img/shopify/ima-fix-01.jpg",
    "link": "https://chumbadas.com.br/products/ima-fix?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>O Imã Fix é o acessório indispensável para pescadores que buscam praticidade e segurança ao preparar seus equipamentos. Fabricado com borracha de alta qualidade e equipado com dois ímãs extremamente fortes, ele se adere firmemente a qualquer superfície ferrosa, permitindo que você apoie suas varas e acessórios de pesca sem preocupações.</p>\n<p>Sua borracha macia e resistente protege a lataria do carro contra arranhões e danos, garantindo um uso seguro e confiável. Compacto e portátil, o Imã Fix pode ser guardado facilmente em qualquer parte do carro, pronto para ser utilizado assim que você chegar ao seu destino de pesca. Basta fixá-lo na lataria e apoiar as varas inclinadas sem o risco de escorregarem ou caírem, graças à força dos ímãs.</p>\n<p>Seja na praia, no rio, no pesqueiro ou em qualquer outro local, o Imã Fix é a solução prática e eficiente para organizar seus equipamentos. Ideal para pescadores que valorizam qualidade, segurança e conveniência.</p>",
    "images": [
      "assets/img/shopify/ima-fix-01.jpg",
      "assets/img/shopify/ima-fix-03.jpg",
      "assets/img/shopify/ima-fix-02.jpg"
    ],
    "video": "assets/video/shopify/642cf361fcbd4a02b6534dabee598d73.mp4",
    "specs": {
      "Material": "Borracha macia protetora contra riscos na lataria e 2 superímãs de neodímio",
      "Função": "Fixação magnética instantânea na lataria do veículo para apoiar varas de pesca inclinadas",
      "Diferencial": "Protege a pintura do veículo e evita quedas ou danos nas varas"
    },
    "section": "Acessórios"
  },
  {
    "id": 56,
    "slug": "amarra-vara-velcro",
    "skuVariants": [{"opts": [], "sku": "PA12125", "price": 17.9}],
    "category": "Acessórios",
    "name": "Amarra Vara Velcro",
    "price": "R$ 17,90",
    "img": "assets/img/shopify/capa-apoio-de-vara-velcro.jpg",
    "link": "https://chumbadas.com.br/products/amarra-vara-velcro?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>Amarra Vara Velcro - Versatilidade e Praticidade na Sua Pescaria</p><br>\n<p>O Amarra Vara Velcro é um acessório indispensável para qualquer pescador que preza pela organização e praticidade. Fabricado em borracha de alta qualidade, o produto é extremamente versátil e durável, proporcionando diferentes formas de utilização tanto durante a pescaria quanto no transporte dos equipamentos.</p><br>\n<p>Com um design inovador, o Amarra Vara Velcro conta com uma faixa de velcro de 50 cm, que facilita a amarração das varas ou do suporte em diversos locais, como guarda-corpos, decks de pesca com gradil, cadeiras e até mesmo no bagageiro de veículos. Isso permite que você transporte as varas com carretilhas já montadas e prontas para o uso, garantindo agilidade e segurança no manuseio dos equipamentos.</p><br>\n<p>Além de ser um suporte prático para varas, o produto também serve como um eficiente amarrador, garantindo que as varas fiquem firmes e bem posicionadas, mesmo em locais de difícil fixação. Sua estrutura de borracha proporciona alta aderência e flexibilidade, adaptando-se perfeitamente a diferentes diâmetros de varas e locais de apoio, evitando deslizamentos e mantendo as varas seguras e estáveis durante toda a pescaria.</p><br>\n<p>Com a adição do velcro de 50 cm, o Amarra Vara Velcro é capaz de oferecer uma fixação ainda mais segura e eficiente, possibilitando amarrações rápidas e descomplicadas em praticamente qualquer superfície. Seja para apoiar as varas durante o uso ou para amarrá-las com segurança no transporte, o Amarra Vara Velcro é a solução definitiva para organização e funcionalidade no seu dia a dia de pesca.</p>",
    "images": [
      "assets/img/shopify/capa-apoio-de-vara-velcro.jpg",
      "assets/img/shopify/02_53040a0a-365d-46ad-abda-3c6ea1315569.jpg",
      "assets/img/shopify/03.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Velcro ultra resistente",
      "Comprimento/Medida": "50 CM"
    },
    "section": "Acessórios"
  },
  {
    "id": 60,
    "slug": "adaptador-da-secretaria",
    "skuVariants": [{"opts": ["Azul"], "sku": "PA12965"}, {"opts": ["Branco"], "sku": "PA12947"}, {"opts": ["Cinza"], "sku": "PA12948"}, {"opts": ["Preto"], "sku": "PA12949"}],
    "category": "Acessórios",
    "name": "Adaptador da Secretária",
    "price": "R$ 19,00",
    "img": "assets/img/shopify/adaptador-secretaria-novo.jpg",
    "link": "https://chumbadas.com.br/products/adaptador-da-secretaria?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Cinza",
        "#94a3b8"
      ],
      [
        "Preto",
        "#111827"
      ]
    ],
    "description": "<p>Com esse adaptador, o pescador consegue unir dois acessórios essenciais em uma única montagem: a Secretária de Pesca e a parte superior do <a href=\"#/produto/varal-chumbada\">Varal</a>.</p><p>Na prática, ele permite usar a Secretária junto com o Varal, deixando tudo mais organizado na beira da praia e ainda servindo como apoio para manter a vara inclinada.</p><p>Mais praticidade, mais organização e mais resistência para sua pescaria.</p><p>O Adaptador para Secretária e Varal da Chumbada Oficial ficou ainda melhor.</p><p>Agora ele recebeu reforço em dois pontos importantes: na região de apoio da Secretária e também na lingueta onde o <a href=\"#/produto/varal-chumbada\">Varal</a> é fixado, trazendo mais resistência, firmeza e segurança no uso.</p><p>Melhoria contínua é isso: ouvir, testar, reforçar e evoluir.</p>",
    "images": [
      "assets/img/shopify/adaptador-secretaria-novo.jpg",
      "assets/img/shopify/adaptador-secretaria-branco.jpg",
      "assets/img/shopify/adaptador-secretaria-preto.jpg",
      "assets/img/shopify/Adaptador-secretaria-cinza-05.jpg"
    ],
    "video": "",
    "specs": {
      "Aplicação": "Pesca esportiva e de competição"
    },
    "section": "Acessórios"
  },
  {
    "id": 76,
    "slug": "tela-de-espremer-iscas",
    "skuVariants": [{"opts": ["Preta"], "sku": "PA11866"}, {"opts": ["Laranja"], "sku": "PA11865"}, {"opts": ["Azul"], "sku": "PA11864"}, {"opts": ["Amarela"], "sku": "PA11863"}, {"opts": ["Verde"], "sku": "PA11862"}, {"opts": ["Vermelha"], "sku": "PA11854"}],
    "category": "Organização",
    "name": "Tela de Espremer Iscas",
    "price": "R$ 4,50",
    "img": "assets/img/shopify/tela-preto.jpg",
    "link": "https://chumbadas.com.br/products/tela-de-espremer-isca-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Preta",
        "#111827"
      ],
      [
        "Laranja",
        "#f97316"
      ],
      [
        "Azul",
        "#2563eb"
      ],
      [
        "Amarela",
        "#facc15"
      ],
      [
        "Verde",
        "#22c55e"
      ],
      [
        "Vermelha",
        "#dc2626"
      ]
    ],
    "variantImageMap": {
      "::Preta": "assets/img/shopify/tela-preto.jpg",
      "::Laranja": "assets/img/shopify/tela-laranja.jpg",
      "::Azul": "assets/img/shopify/azul-claro-capa.jpg",
      "::Amarela": "assets/img/shopify/tela-amarelo.jpg",
      "::Verde": "assets/img/shopify/tela-verde.jpg",
      "::Vermelha": "assets/images/tela-vermelha-a2d4f4df.jpg"
    },
    "description": "O Tela de Espremer Iscas da Chumbada Oficial combina inovação tecnológica e engenharia aplicada ao esporte. Produzido com materiais de alto padrão, é o acessório indispensável para o pescador que não abre mão da confiabilidade, durabilidade e desempenho esportivo em suas jornadas.",
    "images": [
      "assets/img/shopify/tela-preto.jpg",
      "assets/img/shopify/tela-laranja.jpg",
      "assets/img/shopify/azul-claro-capa.jpg",
      "assets/img/shopify/tela-amarelo.jpg",
      "assets/img/shopify/tela-verde.jpg",
      "assets/images/tela-vermelha-a2d4f4df.jpg"
    ],
    "video": "assets/video/shopify/9a7fd88adf6f474e92746620abdf847c.mp4",
    "specs": {
      "Material": "Tela plástica de alta densidade e resistência",
      "Função": "Escoamento de líquidos e prensagem rápida de iscas moídas",
      "Indicação": "Preparo de iscas e engodos para competições ou pesca de praia"
    },
    "section": "Organização"
  },
  {
    "id": 2,
    "slug": "camiseta-de-pesca-masculina",
    "skuVariants": [{"opts": ["G"], "sku": "MRev0026"}, {"opts": ["XG"], "sku": "MRev0012"}, {"opts": ["XXG"], "sku": "MRev0056"}, {"opts": ["EXG"], "sku": "MRev0067"}],
    "section": "Vestuário",
    "category": "Vestuário",
    "name": "Camisa de Pesca",
    "price": "R$ 95,00",
    "img": "assets/img/shopify/camisa.png",
    "link": "https://chumbadas.com.br/products/camiseta-de-pesca-masculina?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "G",
        "R$ 95,00"
      ],
      [
        "XG",
        "R$ 95,00"
      ],
      [
        "XXG",
        "R$ 95,00"
      ],
      [
        "EXG",
        "R$ 95,00"
      ]
    ],
    "description": "<p>Camisa 100% poliester, com fator de proteção solar 35. Estampa em impressão digital.</p>\n<div class=\"table-responsive\" style=\"overflow-x:auto; margin-top: 15px;\">\n    <table class=\"specs-table\">\n        <thead>\n            <tr>\n                <th>MEDIDA (CM)</th>\n                <th>P</th>\n                <th>M</th>\n                <th>G</th>\n                <th>GG</th>\n                <th>XG</th>\n                <th>XXG</th>\n                <th>EXG</th>\n            </tr>\n        </thead>\n        <tbody>\n            <tr>\n                <td><strong>TÓRAX</strong></td>\n                <td>52</td>\n                <td>55</td>\n                <td>58</td>\n                <td>60</td>\n                <td>64</td>\n                <td>67</td>\n                <td>70</td>\n            </tr>\n            <tr>\n                <td><strong>COMPRIMENTO</strong></td>\n                <td>70</td>\n                <td>72</td>\n                <td>74</td>\n                <td>78</td>\n                <td>80</td>\n                <td>81</td>\n                <td>82</td>\n            </tr>\n            <tr>\n                <td><strong>MANGAS</strong></td>\n                <td>82</td>\n                <td>84</td>\n                <td>86</td>\n                <td>88</td>\n                <td>90</td>\n                <td>93</td>\n                <td>95</td>\n            </tr>\n        </tbody>\n    </table>\n</div>\n",
    "images": [
      "assets/img/shopify/camisa.png",
      "assets/img/shopify/camisa-capa.png",
      "assets/img/shopify/camisa-nova.jpg"
    ],
    "video": "",
    "specs": {
      "Material": "Poliéster de alta performance",
      "Proteção Solar": "FPS 35"
    }
  },
  {
    "id": 9,
    "slug": "avental-chumbada",
    "skuVariants": [{"opts": ["Modelo 1"], "sku": "MRev0073", "price": 31.27}, {"opts": ["Modelo 2"], "sku": "MRev0079", "price": 31.27}, {"opts": ["Modelo 3"], "sku": "MRev0080", "price": 31.27}, {"opts": ["Modelo 4"], "sku": "MRev0081", "price": 31.27}, {"opts": ["Modelo 5"], "sku": "MRev0082", "price": 31.27}, {"opts": ["Modelo 6"], "sku": "MRev0083", "price": 31.27}, {"opts": ["Modelo 7"], "sku": "MRev0084", "price": 31.27}, {"opts": ["Modelo 8"], "sku": "MRev0085", "price": 31.27}],
    "category": "Vestuário",
    "name": "Avental Chumbada",
    "price": "R$ 31,27",
    "img": "assets/img/shopify/modelo-6.png",
    "link": "https://chumbadas.com.br/products/avental-chumbada-bolso-duplo?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Modelo 1",
        "R$ 31,27"
      ],
      [
        "Modelo 2",
        "R$ 31,27"
      ],
      [
        "Modelo 3",
        "R$ 31,27"
      ],
      [
        "Modelo 4",
        "R$ 31,27"
      ],
      [
        "Modelo 5",
        "R$ 31,27"
      ],
      [
        "Modelo 6",
        "R$ 31,27"
      ],
      [
        "Modelo 7",
        "R$ 31,27"
      ],
      [
        "Modelo 8",
        "R$ 31,27"
      ]
    ],
    "description": "<p>Apresentamos o Avental Pescador: Com um tecido de fácil limpeza, este avental foi pensado para os apaixonados por pesca! Com dois bolsos estrategicamente posicionados, você pode guardar seu saca anzol, iscador e outros acessórios, tornando tudo mais prático. Ganhe tempo e agilidade nas etapas da pesca!</p>",
    "images": [
      "assets/img/shopify/modelo-6.png"
    ],
    "video": "",
    "specs": {
      "Material": "Tecido impermeável de fácil limpeza",
      "Diferenciais": "2 bolsos frontais estratégicos para acessórios rápidos (saca-anzol, tesoura, iscador)",
      "Função": "Proteção corporal e agilidade durante o manuseio de peixes e iscas"
    },
    "section": "Vestuário"
  },
  {
    "id": 10,
    "slug": "bone-chumbada",
    "skuVariants": [{"opts": ["Branco"], "sku": "MRev0634"}, {"opts": ["Preto"], "sku": "MRev0008"}, {"opts": ["Azul Claro"], "sku": "MRev0752"}, {"opts": ["Azul Marinho"], "sku": "MRev0016"}],
    "category": "Vestuário",
    "name": "Boné Chumbada",
    "price": "R$ 36,00",
    "img": "assets/img/shopify/bone-chumbada.png",
    "link": "https://chumbadas.com.br/products/bone-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Preto",
        "#111827"
      ],
      [
        "Azul Claro",
        "#38bdf8"
      ],
      [
        "Azul Marinho",
        "#0f172a"
      ]
    ],
    "description": "Proporciona máxima proteção contra os raios solares com estilo esportivo e moderno. Feito com materiais respiráveis de alta durabilidade e ajuste confortável, ideal para longas jornadas de exposição ao sol.",
    "images": [
      "assets/img/shopify/bone-chumbada.png",
      "assets/images/bones-09-947dc590.png"
    ],
    "video": "",
    "specs": {
      "Material": "Algodão e Poliéster respirável",
      "Proteção": "Aba curva para máxima proteção solar UV contra raios solares",
      "Ajuste": "Fivela traseira regulável confortável"
    },
    "section": "Vestuário"
  },
  {
    "id": 13,
    "slug": "chapeu-de-palha-chumbada",
    "skuVariants": [{"opts": [], "sku": "MRev0753", "price": 43}],
    "category": "Vestuário",
    "name": "Chapéu de Palha Chumbada",
    "price": "R$ 43,00",
    "img": "assets/img/shopify/chapeu-capa.png",
    "link": "https://chumbadas.com.br/products/chapel-de-palha-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>Chapéu de Palha da Chumbada Oficial</p>\n<p>Descubra o Chapéu de Palha da Chumbada Oficial, um acessório essencial para qualquer aventureiro ao ar livre! Projetado para oferecer proteção máxima contra os raios solares, este chapéu combina estilo rústico e funcionalidade.</p>\n<p>O Chapéu de Palha da Chumbada Oficial é leve e durável, garantindo conforto durante longas jornadas sob o sol. Sua aba larga proporciona uma sombra refrescante, mantendo o rosto e o pescoço protegidos dos raios UV nocivos.</p>\n<p>Com uma fita ajustável para um encaixe seguro e personalizado, este chapéu é ideal para pescadores, caminhantes e todos que apreciam a vida ao ar livre. Além disso, seu design clássico e elegante faz com que ele seja perfeito para qualquer ocasião, seja uma pescaria em um lago tranquilo ou um passeio casual no campo.</p>\n<p>Características:</p>\n<p>- Material: Palha de alta qualidade<br>- Aba larga para proteção solar<br>- Fita ajustável para um encaixe confortável<br>- Leve e durável<br>- Design clássico e elegante</p>\n<p>O Chapéu de Palha da Chumbada Oficial não é apenas um item de proteção, mas também um símbolo de estilo e respeito à natureza. Adquira o seu e esteja preparado para qualquer aventura ao ar livre!</p>\n<!---->",
    "images": [
      "assets/img/shopify/chapeu-capa.png",
      "assets/img/shopify/chapeu_94827940-2a70-4825-baab-4666a1aaaeb8.png",
      "assets/img/shopify/chapeu-2.png"
    ],
    "video": "",
    "specs": {
      "Material": "Palha natural de alta qualidade",
      "Aba": "Aba larga para excelente sombra de rosto e pescoço",
      "Ajuste": "Fita regulável sob o queixo para encaixe seguro"
    },
    "section": "Vestuário"
  },
  {
    "id": 77,
    "slug": "toalha-de-mao",
    "skuVariants": [{"opts": ["Modelo 1"], "sku": "MRev0075", "price": 10.75}, {"opts": ["Modelo 2"], "sku": "MRev0086", "price": 10.75}, {"opts": ["Modelo 3"], "sku": "MRev0087", "price": 10.75}, {"opts": ["Modelo 4"], "sku": "MRev0088", "price": 10.75}, {"opts": ["Modelo 5"], "sku": "MRev0089", "price": 10.75}, {"opts": ["Modelo 6"], "sku": "MRev0090", "price": 10.75}],
    "category": "Vestuário",
    "name": "Toalha de Mão",
    "price": "R$ 10,75",
    "img": "assets/img/shopify/toalha-capa.png",
    "link": "https://chumbadas.com.br/products/toalha-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "Modelo 1",
        "R$ 10,75"
      ],
      [
        "Modelo 2",
        "R$ 10,75"
      ],
      [
        "Modelo 3",
        "R$ 10,75"
      ],
      [
        "Modelo 4",
        "R$ 10,75"
      ],
      [
        "Modelo 5",
        "R$ 10,75"
      ],
      [
        "Modelo 6",
        "R$ 10,75"
      ]
    ],
    "description": "Apresentamos a Toalha Multiuso de Pesca da Chumbada Oficial 60x35: a companheira essencial para todas as suas aventuras à beira d'água. Projetada com paixão e precisão para os entusiastas da pesca, nossa inovadora toalha une funcionalidade, durabilidade e conveniência em um único produto.<br><br>Com suas generosas dimensões de 60x35, a Toalha da Chumbada Oficial oferece uma superfície ampla e altamente absorvente para atender a uma variedade de necessidades durante suas atividades de pesca. Seu material exclusivo, composto por um pano de fácil limpeza, combina a capacidade de absorção de água com uma textura que permite a remoção eficiente de sujeira, lama e detritos dos equipamentos e das mãos sendo de fácil limpeza após o uso.<br><br>O diferencial da Toalha da Chumbada Oficial reside em sua resistência e aderência excepcionais. Seja para segurar um peixe com esporões, enxugar as mãos molhadas ou limpar cuidadosamente seus utensílios, esta toalha foi desenvolvida para superar desafios diversos. A textura do tecido permite que você tenha uma firmeza segura. <br><br>Além disso, a Toalha da Chumbada Oficial 60x35 foi concebida para ser compacta e leve, tornando-a facilmente transportável em suas aventuras. Seu design de alta qualidade garante a longevidade, resistindo ao desgaste do ambiente externo e ao uso frequente.<br><br>**Características da Toalha da Chumbada Oficial 60x35:**<br><br>- Dimensões: 60x35 cm, oferecendo uma área ampla de uso.<br>- Régua Integrada: Possui uma régua de 40 cm para medir com precisão o peixe capturado.<br>- Material de Fácil Limpeza: Permite a remoção rápida de sujeira e detritos.<br>- Absorção Eficiente: Mantém suas mãos, equipamentos e peixes limpos e secos.<br>- Textura de Aderência: Manipule peixes com esporões e utensílios com segurança.<br>- Durabilidade Excepcional: Construída para resistir ao uso árduo ao ar livre.<br>- Leve e Compacta: Perfeita para transportar em suas aventuras de pesca.<br><br>Seja você um pescador experiente ou um amante da natureza que deseja explorar a pesca, a Toalha da Chumbada Oficial 60x35 é a parceira confiável que aprimorará sua experiência. Desde a secagem rápida das mãos até a manipulação cuidadosa de peixes espinhosos e a medição precisa, essa toalha versátil e funcional está pronta para se tornar um item indispensável em todas as suas jornadas de pesca.<br>",
    "images": [
      "assets/img/shopify/toalha-capa.png",
      "assets/img/shopify/toalha-05_4069c005-8c7b-4992-a007-522148c621f3.png",
      "assets/img/shopify/toalha-01_73ca1cc4-ff76-4430-9b28-a98367ec9f13.png",
      "assets/img/shopify/toalha-02_487ce787-267f-4406-8735-6a787575af17.png",
      "assets/img/shopify/toalha-04_dd9133e0-8965-4298-a309-b2a8a26f26ac.png",
      "assets/img/shopify/toalha-03_2b88297b-b6d6-4ba4-95e6-b2872d21db25.png",
      "assets/img/shopify/toalha-06_99e1ec8a-7b6a-4613-9016-cfb94ed110f5.png"
    ],
    "video": "",
    "specs": {
      "Comprimento/Medida": "40 CM",
      "Dimensões": "60X35CM"
    },
    "section": "Vestuário"
  },
  {
    "id": 78,
    "slug": "tubeneck-tradicional",
    "skuVariants": [{"opts": [], "sku": "MRev0801", "price": 41}],
    "category": "Vestuário",
    "name": "Tubeneck Tradicional",
    "price": "R$ 41,00",
    "img": "assets/img/shopify/Tube-Neck-tradicional-capa.png",
    "link": "https://chumbadas.com.br/products/tube-neck-tradicional?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "description": "<p>### Descritivo do Produto: Tube Neck Tradicional</p>\n<p>#### Proteção Completa para Seu Rosto</p>\n<p>O Tube Neck Tradicional é a escolha perfeita para quem busca proteção e conforto durante atividades ao ar livre. Projetado para proteger seu rosto do sol e de insetos, ele é ideal para praticantes de esportes, pescadores, ciclistas, corredores e aventureiros em geral.</p>\n<p>#### Características Principais:</p>\n<p>- Material de Altíssima Qualidade: Fabricado com materiais premium que garantem durabilidade e resistência, o Tube Neck Tradicional é um acessório indispensável para sua proteção diária.<br>  <br>- Secagem Ultra Rápida: Com tecnologia de secagem rápida, o Tube Neck Tradicional mantém você seco e confortável, mesmo durante as atividades mais intensas.<br>  <br>- Controle Térmico: Desenvolvido para proporcionar controle térmico eficiente, ajuda a regular a temperatura corporal, mantendo-o fresco em climas quentes e aquecido em climas frios.<br>  <br>- Proteção Solar 50+ FPS: Equipado com fator de proteção solar 50+, ele bloqueia os raios UV nocivos, protegendo sua pele dos danos causados pela exposição ao sol.<br>  <br>- Formato Anatômico: Seu design anatômico garante um ajuste perfeito ao rosto, oferecendo conforto durante todo o dia, sem causar desconforto ou irritação.</p>\n<p><br>#### Cuidados e Manutenção</p>\n<p>Para garantir a durabilidade do seu Tube Neck Tradicional, lave-o à mão com sabão neutro e deixe secar à sombra. Evite o uso de alvejantes e a exposição prolongada ao sol após a lavagem.</p>\n<p>### Benefícios do Tube Neck Tradicional:</p>\n<p>- Proteção: Contra o sol e insetos.<br>- Conforto: Uso prolongado sem desconforto.<br>- Qualidade: Materiais duráveis e eficientes.</p>\n<p>Invista na sua proteção com o Tube Neck Tradicional e aproveite ao máximo suas atividades ao ar livre com segurança e conforto!</p>\n<!---->",
    "images": [
      "assets/img/shopify/Tube-Neck-tradicional-capa.png",
      "assets/img/shopify/Tube-Neck-tradicional.png"
    ],
    "video": "",
    "specs": {
      "Material": "Microfibra técnica respirável de altíssima qualidade",
      "Proteção Solar": "FPS 50+ contra raios UV",
      "Diferenciais": "Formato anatômico, secagem ultra rápida e regulação térmica"
    },
    "section": "Vestuário"
  },
  {
    "id": 79,
    "slug": "tubeneck-premium",
    "skuVariants": [{"opts": ["Branco"], "sku": "MRev0802", "price": 59}, {"opts": ["Azul Escuro"], "sku": "MRev0877", "price": 59}],
    "category": "Vestuário",
    "name": "Tubeneck Premium",
    "price": "R$ 59,00",
    "img": "assets/img/shopify/Tube-Neck-Premium.capa.png",
    "link": "https://chumbadas.com.br/products/tube-neck-premium?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "swatches": [
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Azul Escuro",
        "#1e3a8a"
      ]
    ],
    "description": "<p>### Tube Neck Premium: Proteção Superior para suas Aventuras ao Ar Livre</p>\n<p>O Tube Neck Premium é o acessório indispensável para quem busca proteção e conforto durante atividades ao ar livre, como pescaria, trilhas, ciclismo e muito mais. Desenvolvido com tecnologia de ponta, este produto oferece uma série de benefícios que garantem a melhor experiência possível.</p>\n<p>#### Características Principais:</p>\n<p>- Proteção Completa: Bloqueia eficazmente os raios solares com proteção solar de 50+ FPS, mantendo sua pele segura dos danos causados pelo sol.<br>- Respiração Facilitada: Furos feitos a laser na posição da boca permitem uma respiração fácil e natural, evitando que seus óculos embacem, essencial durante momentos de concentração, como na pescaria.<br>- Conforto Prolongado: O formato anatômico do Tube Neck Premium se ajusta perfeitamente ao seu rosto, proporcionando conforto durante todo o dia sem causar incômodos.<br>- Alta Qualidade de Material: Fabricado com materiais de altíssima qualidade, este produto oferece controle térmico eficiente, mantendo você fresco mesmo em dias quentes.<br>- Secagem Ultra Rápida: Ideal para atividades que envolvem água ou suor, o tecido de secagem ultra rápida garante que você permaneça seco e confortável.</p>\n<p>#### Benefícios Adicionais:</p>\n<p>- Proteção contra Insetos: Além de proteger contra o sol, o Tube Neck Premium também ajuda a manter insetos indesejados longe do seu rosto.<br>- Versatilidade: Pode ser usado de diversas formas – como máscara, bandana, cachecol ou faixa de cabelo – adaptando-se às suas necessidades específicas.<br>- Estilo e Funcionalidade: Com um design moderno e prático, o Tube Neck Premium não só oferece proteção e conforto, mas também adiciona um toque de estilo às suas aventuras.</p>\n<p>#### Ideal Para:</p>\n<p>- Pescadores<br>- Ciclistas<br>- Caminhantes e Trilheiros<br>- Praticantes de esportes ao ar livre<br>- Qualquer pessoa que precise de proteção e conforto sob o sol</p>\n<p>Escolha o Tube Neck Premium e descubra a combinação perfeita de proteção, conforto e praticidade para suas atividades ao ar livre. Proteja-se com estilo e eficiência em qualquer situação.</p>\n<!----><!---->",
    "images": [
      "assets/img/shopify/Tube-Neck-Premium.capa.png",
      "assets/img/shopify/Tube-Neck-Premium.png",
      "assets/img/shopify/Tube-Neck-Premium-azul.png"
    ],
    "video": "",
    "specs": {
      "Material": "Microfibra técnica respirável de altíssima qualidade",
      "Proteção Solar": "FPS 50+ contra raios UV",
      "Diferenciais": "Furos feitos a laser na posição da boca para evitar embaçar óculos, secagem ultra rápida, formato anatômico"
    },
    "section": "Vestuário"
  },
  {
    "id": 80,
    "slug": "calca-corta-vento-esporte",
    "skuVariants": [{"opts": ["Preto", "P"], "sku": "MRev2035"}, {"opts": ["Preto", "M"], "sku": "MRev2036"}, {"opts": ["Preto", "G"], "sku": "MRev2037"}, {"opts": ["Preto", "GG"], "sku": "MRev2038"}, {"opts": ["Preto", "1XG"], "sku": "MRev2039"}, {"opts": ["Preto", "2XG"], "sku": "MRev2040"}, {"opts": ["Azul Marinho", "P"], "sku": "MRev2052"}, {"opts": ["Azul Marinho", "M"], "sku": "MRev2053"}, {"opts": ["Azul Marinho", "G"], "sku": "MRev2054"}, {"opts": ["Azul Marinho", "GG"], "sku": "MRev2055"}, {"opts": ["Azul Marinho", "1XG"], "sku": "MRev2056"}, {"opts": ["Azul Marinho", "2XG"], "sku": "MRev2057"}],
    "section": "Vestuário",
    "category": "Vestuário",
    "name": "Calça Corta Vento Esporte",
    "price": "R$ 99,90",
    "img": "assets/images/calca-corta-vento-esporte-preta-545adbbf.png",
    "link": "https://chumbadas.com.br/products/calca-corta-vento-esporte?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 99,90"
      ],
      [
        "M",
        "R$ 99,90"
      ],
      [
        "G",
        "R$ 99,90"
      ],
      [
        "GG",
        "R$ 99,90"
      ],
      [
        "1XG",
        "R$ 99,90"
      ],
      [
        "2XG",
        "R$ 99,90"
      ]
    ],
    "swatches": [
      [
        "Preto",
        "#111827"
      ],
      [
        "Azul Marinho",
        "#0f172a"
      ]
    ],
    "description": "Desenvolvida com tecido técnico inteligente, esta peça bloqueia o vento e resiste a respingos d'água, mantendo o conforto térmico sem comprometer a transpiração. Conta com design esportivo e caimento ergonômico, ideal para treinos e pescarias em condições dinâmicas.",
    "images": [
      "assets/images/calca-corta-vento-esporte-preta-545adbbf.png"
    ],
    "video": "assets/video/shopify/5f3bacff2ae44ac0897a7bcb676d9ebf.mp4",
    "specs": {
      "Material": "Tecido técnico inteligente (bloqueia vento e respingos)",
      "Diferenciais": "Design esportivo, caimento ergonômico, ótima respirabilidade e secagem rápida",
      "Indicação": "Treinos e pescarias em condições de ventania ou chuva leve"
    }
  },
  {
    "id": 81,
    "slug": "calca-elastic-comfort",
    "skuVariants": [{"opts": ["Preto", "P"], "sku": "MRev2041"}, {"opts": ["Preto", "M"], "sku": "MRev2042"}, {"opts": ["Preto", "G"], "sku": "MRev1972"}, {"opts": ["Preto", "GG"], "sku": "MRev2043"}, {"opts": ["Preto", "1XG"], "sku": "MRev2044"}, {"opts": ["Preto", "2XG"], "sku": "MRev2045"}, {"opts": ["Verde Escuro", "P"], "sku": "MRev2046"}, {"opts": ["Verde Escuro", "M"], "sku": "MRev2047"}, {"opts": ["Verde Escuro", "G"], "sku": "MRev2048"}, {"opts": ["Verde Escuro", "GG"], "sku": "MRev2049"}, {"opts": ["Verde Escuro", "1XG"], "sku": "MRev2050"}, {"opts": ["Verde Escuro", "2XG"], "sku": "MRev2051"}],
    "category": "Vestuário",
    "name": "Calça Elastic Comfort",
    "price": "R$ 129,90",
    "img": "assets/images/calca-elastica-comfort-verde-d9d9f7c1.png",
    "link": "https://chumbadas.com.br/products/calca-elastic-comfort?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 129,90"
      ],
      [
        "M",
        "R$ 129,90"
      ],
      [
        "G",
        "R$ 129,90"
      ],
      [
        "GG",
        "R$ 129,90"
      ],
      [
        "1XG",
        "R$ 129,90"
      ],
      [
        "2XG",
        "R$ 129,90"
      ]
    ],
    "swatches": [
      [
        "Preto",
        "#111827"
      ],
      [
        "Verde Escuro",
        "#14532d"
      ]
    ],
    "description": "Vestuário técnico esportivo projetado para atletas e pescadores exigentes. Combina proteção contra intempéries, excelente respirabilidade e flexibilidade total de movimentos.",
    "images": [
      "assets/images/calca-elastica-comfort-verde-d9d9f7c1.png"
    ],
    "video": "assets/video/shopify/afcba22e8161455985558453fe7ca258.mp4",
    "specs": {
      "Material": "Tecido técnico elástico de alta performance",
      "Diferenciais": "Flexibilidade total de movimentos, respirabilidade e resistência a rasgos",
      "Indicação": "Vestuário esportivo para pescadores e atletas exigentes"
    },
    "section": "Vestuário"
  },
  {
    "id": 82,
    "slug": "blusa-corta-vento-comfort",
    "skuVariants": [{"opts": ["Preta", "P"], "sku": "MRev2058"}, {"opts": ["Preta", "M"], "sku": "MRev2059"}, {"opts": ["Preta", "G"], "sku": "MRev2060"}, {"opts": ["Preta", "GG"], "sku": "MRev2061"}, {"opts": ["Preta", "1XG"], "sku": "MRev2062"}, {"opts": ["Preta", "2XG"], "sku": "MRev2063"}],
    "category": "Vestuário",
    "name": "Blusa Corta Vento Comfort",
    "price": "R$ 155,00",
    "img": "assets/img/shopify/Corta-vento-confort-preta-01.jpg",
    "link": "https://chumbadas.com.br/products/blusa-corta-vento-comfort?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 155,00"
      ],
      [
        "M",
        "R$ 155,00"
      ],
      [
        "G",
        "R$ 155,00"
      ],
      [
        "GG",
        "R$ 155,00"
      ],
      [
        "1XG",
        "R$ 155,00"
      ],
      [
        "2XG",
        "R$ 155,00"
      ]
    ],
    "swatches": [
      [
        "Preta",
        "#111827"
      ]
    ],
    "description": "<p>Blusa Corta Vento - Alta Qualidade e Versatilidade</p>\n<p>Descubra a Blusa Corta Vento, projetada para oferecer proteção e conforto em qualquer ocasião. Feita com material de alta qualidade, esta blusa é ideal para bloquear o vento, mantendo você aquecido e protegido. </p>\n<p>Com um design ultraleve e compacto, a Blusa Corta Vento é perfeita para ser levada em suas aventuras de pescaria sem ocupar espaço na sua mochila. Além disso, sua beleza e estilo tornam-a uma peça versátil, adequada para o uso no dia a dia. </p>\n<p>Disponível na elegante cor azul escuro, esta blusa não só proporciona funcionalidade, mas também um toque moderno ao seu guarda-roupa. Seja para enfrentar o vento frio durante a pescaria ou para compor um visual casual, a Blusa Corta Vento é a escolha ideal para quem busca praticidade sem abrir mão do estilo.</p>\n<!---->\n<h4>Tabela de Medidas</h4>\n<table class=\"size-table\">\n  <thead>\n    <tr>\n      <th>Tamanho</th>\n      <th>P</th>\n      <th>M</th>\n      <th>G</th>\n      <th>GG</th>\n      <th>EXG</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Largura</td>\n      <td>56</td>\n      <td>58</td>\n      <td>60</td>\n      <td>62</td>\n      <td>68</td>\n    </tr>\n    <tr>\n      <td>Altura</td>\n      <td>65</td>\n      <td>67</td>\n      <td>70</td>\n      <td>72</td>\n      <td>80</td>\n    </tr>\n  </tbody>\n</table>\n",
    "images": [
      "assets/img/shopify/Corta-vento-confort-preta-01.jpg",
      "assets/img/shopify/Corta-vento-confort-preta-02.jpg",
      "assets/img/shopify/Corta-vento-confort-preta-03.jpg",
      "assets/img/shopify/Corta-vento-confort-preta-P.jpg",
      "assets/img/shopify/Corta-vento-confort-preta-M.jpg",
      "assets/img/shopify/Corta-vento-confort-preta-G.jpg",
      "assets/img/shopify/Corta-vento-confort-preta-GG.jpg",
      "assets/img/shopify/Corta-vento-confort-preta-1XG.jpg",
      "assets/img/shopify/Corta-vento-confort-preta-2XG.jpg"
    ],
    "video": "assets/video/shopify/5f3bacff2ae44ac0897a7bcb676d9ebf.mp4",
    "specs": {
      "Material": "Tecido técnico leve corta-vento (Semi-impermeável)",
      "Diferenciais": "Design ultraleve e compacto (não ocupa espaço na mochila), estilo versátil para uso diário",
      "Proteção": "Bloqueio eficiente contra vento frio e respingos d'água"
    },
    "section": "Vestuário"
  },
  {
    "id": 83,
    "slug": "blusa-corta-vento-esporte",
    "skuVariants": [{"opts": ["Azul Claro", "P"], "sku": "MRev2064"}, {"opts": ["Azul Claro", "M"], "sku": "MRev2065"}, {"opts": ["Azul Claro", "G"], "sku": "MRev2066"}, {"opts": ["Azul Claro", "GG"], "sku": "MRev2067"}, {"opts": ["Azul Claro", "1XG"], "sku": "MRev2068"}, {"opts": ["Azul Claro", "2XG"], "sku": "MRev2069"}, {"opts": ["Azul Escuro", "P"], "sku": "MRev1974"}, {"opts": ["Azul Escuro", "M"], "sku": "MRev1975"}, {"opts": ["Azul Escuro", "G"], "sku": "MRev1976"}, {"opts": ["Azul Escuro", "GG"], "sku": "MRev1977"}, {"opts": ["Azul Escuro", "1XG"], "sku": "MRev1978"}, {"opts": ["Azul Escuro", "2XG"], "sku": "MRev1970"}, {"opts": ["Branco", "P"], "sku": "MRev2076"}, {"opts": ["Branco", "M"], "sku": "MRev2077"}, {"opts": ["Branco", "G"], "sku": "MRev2078"}, {"opts": ["Branco", "GG"], "sku": "MRev2079"}, {"opts": ["Branco", "1XG"], "sku": "MRev2080"}, {"opts": ["Branco", "2XG"], "sku": "MRev2081"}, {"opts": ["Laranja", "P"], "sku": "MRev2070"}, {"opts": ["Laranja", "M"], "sku": "MRev2071"}, {"opts": ["Laranja", "G"], "sku": "MRev2072"}, {"opts": ["Laranja", "GG"], "sku": "MRev2073"}, {"opts": ["Laranja", "1XG"], "sku": "MRev2074"}, {"opts": ["Laranja", "2XG"], "sku": "MRev2075"}],
    "category": "Vestuário",
    "name": "Blusa Corta Vento Esporte",
    "price": "R$ 119,00",
    "img": "assets/img/shopify/capa_29c7635b-6c50-4d01-ab38-79cc9c4e900d.png",
    "link": "https://chumbadas.com.br/products/blusa-corta-vento-chumbada-1?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 119,00"
      ],
      [
        "M",
        "R$ 119,00"
      ],
      [
        "G",
        "R$ 119,00"
      ],
      [
        "GG",
        "R$ 119,00"
      ],
      [
        "1XG",
        "R$ 119,00"
      ],
      [
        "2XG",
        "R$ 119,00"
      ]
    ],
    "swatches": [
      [
        "Azul Claro",
        "#38bdf8"
      ],
      [
        "Azul Escuro",
        "#1e3a8a"
      ],
      [
        "Branco",
        "#ffffff"
      ],
      [
        "Laranja",
        "#f97316"
      ]
    ],
    "description": "<p>Blusa Corta Vento - Alta Qualidade e Versatilidade</p>\n<p>Descubra a Blusa Corta Vento, projetada para oferecer proteção e conforto em qualquer ocasião. Feita com material de alta qualidade, esta blusa é ideal para bloquear o vento, mantendo você aquecido e protegido. </p>\n<p>Com um design ultraleve e compacto, a Blusa Corta Vento é perfeita para ser levada em suas aventuras de pescaria sem ocupar espaço na sua mochila. Além disso, sua beleza e estilo tornam-a uma peça versátil, adequada para o uso no dia a dia. </p>\n<p>Disponível na elegante cor azul escuro, esta blusa não só proporciona funcionalidade, mas também um toque moderno ao seu guarda-roupa. Seja para enfrentar o vento frio durante a pescaria ou para compor um visual casual, a Blusa Corta Vento é a escolha ideal para quem busca praticidade sem abrir mão do estilo.</p>\n<!---->\n<h4>Tabela de Medidas</h4>\n<table class=\"size-table\">\n  <thead>\n    <tr>\n      <th>Tamanho</th>\n      <th>P</th>\n      <th>M</th>\n      <th>G</th>\n      <th>GG</th>\n      <th>EXG</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Largura</td>\n      <td>56</td>\n      <td>58</td>\n      <td>60</td>\n      <td>62</td>\n      <td>68</td>\n    </tr>\n    <tr>\n      <td>Altura</td>\n      <td>65</td>\n      <td>67</td>\n      <td>70</td>\n      <td>72</td>\n      <td>80</td>\n    </tr>\n  </tbody>\n</table>\n",
    "images": [
      "assets/img/shopify/capa_29c7635b-6c50-4d01-ab38-79cc9c4e900d.png",
      "assets/img/shopify/corta-vento-azul-claro.jpg",
      "assets/img/shopify/corta-vento-branco.jpg",
      "assets/img/shopify/corta-vento-laranja.jpg",
      "assets/img/shopify/Corta-vento-chumbada.png",
      "assets/img/shopify/Corta-vento-chumbada-costas.png",
      "assets/img/shopify/P_2.jpg",
      "assets/img/shopify/M_2.jpg",
      "assets/img/shopify/G_2.jpg",
      "assets/img/shopify/GG_2.jpg",
      "assets/img/shopify/1XG_2.jpg",
      "assets/img/shopify/2XG_2.jpg"
    ],
    "video": "assets/video/shopify/5f3bacff2ae44ac0897a7bcb676d9ebf.mp4",
    "specs": {
      "Material": "Tecido técnico leve corta-vento (Semi-impermeável)",
      "Diferenciais": "Design ultraleve e compacto, ótimo caimento para prática esportiva dinâmica",
      "Proteção": "Bloqueio eficiente contra vento frio e respingos d'água"
    },
    "section": "Vestuário"
  },
  {
    "id": 84,
    "slug": "blusa-corta-vento-presa-viva",
    "skuVariants": [{"opts": ["P"], "sku": "MRev0796"}, {"opts": ["M"], "sku": "MRev0797"}, {"opts": ["G"], "sku": "MRev0798"}, {"opts": ["GG"], "sku": "MRev0799"}, {"opts": ["EXG"], "sku": "MRev0800"}],
    "category": "Vestuário",
    "name": "Blusa Corta Vento Presa Viva",
    "price": "R$ 260,00",
    "img": "assets/img/shopify/corta-vento-capa.png",
    "link": "https://chumbadas.com.br/products/blusa-corta-vento-presa-viva-chumbada?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "vars": [
      [
        "P",
        "R$ 260,00"
      ],
      [
        "M",
        "R$ 260,00"
      ],
      [
        "G",
        "R$ 260,00"
      ],
      [
        "GG",
        "R$ 260,00"
      ],
      [
        "EXG",
        "R$ 260,00"
      ]
    ],
    "description": "<p>Blusa Corta Vento - Alta Qualidade e Versatilidade</p>\n<p>Descubra a Blusa Corta Vento, projetada para oferecer proteção e conforto em qualquer ocasião. Feita com material de alta qualidade, esta blusa é ideal para bloquear o vento, mantendo você aquecido e protegido. </p>\n<p>Com um design ultraleve e compacto, a Blusa Corta Vento é perfeita para ser levada em suas aventuras de pescaria sem ocupar espaço na sua mochila. Além disso, sua beleza e estilo tornam-a uma peça versátil, adequada para o uso no dia a dia. </p>\n<p>Disponível na elegante cor azul escuro, esta blusa não só proporciona funcionalidade, mas também um toque moderno ao seu guarda-roupa. Seja para enfrentar o vento frio durante a pescaria ou para compor um visual casual, a Blusa Corta Vento é a escolha ideal para quem busca praticidade sem abrir mão do estilo.</p>\n<!---->\n<h4>Tabela de Medidas</h4>\n<table class=\"size-table\">\n  <thead>\n    <tr>\n      <th>Tamanho</th>\n      <th>P</th>\n      <th>M</th>\n      <th>G</th>\n      <th>GG</th>\n      <th>EXG</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Largura</td>\n      <td>56</td>\n      <td>58</td>\n      <td>60</td>\n      <td>62</td>\n      <td>68</td>\n    </tr>\n    <tr>\n      <td>Altura</td>\n      <td>65</td>\n      <td>67</td>\n      <td>70</td>\n      <td>72</td>\n      <td>80</td>\n    </tr>\n  </tbody>\n</table>\n",
    "images": [
      "assets/img/shopify/corta-vento-capa.png",
      "assets/img/shopify/Corta-Vento.png",
      "assets/img/shopify/photo_2024-05-17_10-18-31_e8372812-e178-46e9-9421-0f3604b60daf.jpg"
    ],
    "video": "assets/video/shopify/5f3bacff2ae44ac0897a7bcb676d9ebf.mp4",
    "specs": {
      "Material": "Tecido técnico leve corta-vento (Semi-impermeável) especial Presa Viva",
      "Diferenciais": "Design ultraleve, alta durabilidade e costuras elásticas reforçadas",
      "Proteção": "Bloqueio de vento e conforto térmico excepcional na beira da água"
    },
    "section": "Vestuário"
  },
  {
    "id": 87,
    "slug": "jaqueta-de-pesca",
    "skuVariants": [{"opts": ["P"], "sku": "MRev0897"}, {"opts": ["M"], "sku": "MRev0898"}, {"opts": ["G"], "sku": "MRev0899"}, {"opts": ["GG"], "sku": "MRev0900"}, {"opts": ["EGG"], "sku": "MRev0901"}, {"opts": ["1XG"], "sku": "MRev0902"}, {"opts": ["2XG"], "sku": "MRev0903"}],
    "section": "Vestuário",
    "category": "Vestuário",
    "name": "Jaqueta de Pesca",
    "price": "R$ 326,00",
    "img": "assets/img/shopify/jaqueta-de-pesca.png",
    "link": "https://chumbadas.com.br/products/jaqueta-de-pesca?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web",
    "featured": false,
    "vars": [
      [
        "P",
        "R$ 326,00"
      ],
      [
        "M",
        "R$ 326,00"
      ],
      [
        "G",
        "R$ 326,00"
      ],
      [
        "GG",
        "R$ 326,00"
      ],
      [
        "EGG",
        "R$ 326,00"
      ],
      [
        "1XG",
        "R$ 326,00"
      ],
      [
        "2XG",
        "R$ 326,00"
      ]
    ],
    "description": "<p><strong>Jaqueta de Pesca Chumbada Oficial</strong></p>\n<p>Mantenha-se aquecido e protegido com a Jaqueta de Pesca Chumbada Oficial. Com uma arte exclusiva de um pescador nas costas, esta jaqueta combina estilo e funcionalidade. Feita em azul escuro, é perfeita para dias frios e ventosos, oferecendo conforto térmico e resistência ao vento. A frase \"Chumbada Oficial\" está estampada em uma manga, enquanto \"Pescar é Viver\" na outra, reforça a paixão pela pesca. Ideal para pescadores que buscam desempenho e estilo nas suas aventuras.</p>",
    "images": [
      "assets/img/shopify/jaqueta-de-pesca.png"
    ]
  }
];
