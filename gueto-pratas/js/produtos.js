/* =========================================================
   GUETO PRATAS — CATÁLOGO DE PRODUTOS
   ---------------------------------------------------------
   Para ADICIONAR um produto: copie um bloco { ... }, cole no
   final da lista e altere os dados. O "id" deve ser único.
   Para REMOVER: apague o bloco inteiro do produto.
   Para EDITAR: altere nome, preço, descrição ou imagem.

   "categoria" deve ser UMA destas chaves:
   correntes-masculinas | pulseiras-masculinas | colares-femininos
   pulseiras-femininas | brincos-femininos | brincos-masculinos
   dedeiras | aliancas | limpeza
   Para o produto aparecer em mais de uma categoria, use uma lista:
   categoria: ["pulseiras-masculinas", "pulseiras-femininas"]

   "preco": preço de venda. Use ponto para centavos (ex.: 219.99).
   "precoAntigo": opcional. Se preenchido, o site mostra
       "de R$ X por R$ Y" e o selo de desconto. Para tirar a
       promoção, apague essa linha.
   "estoque": opcional. Quantas unidades você tem. O carrinho não
       deixa pedir mais que isso, e com 1 aparece "Última unidade".
       Sem essa linha, não há limite.
   "imagem": arquivo na pasta img (ex.: "img/corrente-grumet.jpg").
       Deixe "" enquanto não tiver foto: aparece a imagem padrão.

   Categoria sem nenhum produto mostra "Esgotado no momento".
   ========================================================= */

   const CATEGORIAS = [
    { id: "correntes-masculinas", nome: "Correntes Masculinas", imagem: "" },
    { id: "pulseiras-masculinas", nome: "Pulseiras Masculinas", imagem: "" },
    { id: "colares-femininos",    nome: "Colares Femininos",    imagem: "" },
    { id: "pulseiras-femininas",  nome: "Pulseiras Femininas",  imagem: "" },
    { id: "brincos-femininos",    nome: "Brincos Femininos",    imagem: "" },
    { id: "brincos-masculinos",   nome: "Brincos Masculinos",   imagem: "" },
    { id: "dedeiras",             nome: "Dedeiras",             imagem: "" },
    { id: "aliancas",             nome: "Alianças",             imagem: "" },
    { id: "limpeza",              nome: "Limpeza",              imagem: "" }
  ];
  
  const PRODUTOS = [
    // ---------- CORRENTES MASCULINAS ----------
    {
      id: 1,
      nome: "Corrente Grumet 3mm 70cm",
      categoria: "correntes-masculinas",
      precoAntigo: 249.00,
      preco: 219.00,
      estoque: 1,
      imagem: "",
      descricao: "Corrente grumet de 3 mm em prata 925 italiana, 70 cm de comprimento."
    },
    {
      id: 2,
      nome: "Corrente Grumet 2mm 70cm",
      categoria: "correntes-masculinas",
      preco: 134.90,
      estoque: 1,
      imagem: "",
      descricao: "Corrente grumet de 2 mm em prata 925 italiana, 70 cm de comprimento."
    },
    {
      id: 3,
      nome: "Corrente Grumet 4mm 70cm",
      categoria: "correntes-masculinas",
      preco: 325.00,
      estoque: 1,
      imagem: "",
      descricao: "Corrente grumet de 4 mm em prata 925 italiana, 70 cm de comprimento."
    },
    {
      id: 4,
      nome: "Corrente Grumet 3mm 80cm",
      categoria: "correntes-masculinas",
      preco: 299.00,
      estoque: 2,
      imagem: "",
      descricao: "Corrente grumet de 3 mm em prata 925 italiana, 80 cm de comprimento."
    },
  
    // ---------- PULSEIRAS MASCULINAS ----------
    {
      id: 5,
      nome: "Pulseira Cartier 2mm Super Premium",
      categoria: "pulseiras-masculinas",
      preco: 79.00,
      estoque: 1,
      imagem: "",
      descricao: "Pulseira com elos cartier de 2 mm em prata 925 italiana, linha super premium."
    },
    {
      id: 6,
      nome: "Pulseira Piastrini 2mm",
      categoria: "pulseiras-masculinas",
      preco: 59.00,
      estoque: 1,
      imagem: "",
      descricao: "Pulseira piastrini de 2 mm em prata 925 italiana."
    },
    {
      id: 7,
      nome: "Pulseira Grumet 2mm",
      categoria: "pulseiras-masculinas",
      preco: 58.00,
      estoque: 2,
      imagem: "",
      descricao: "Pulseira grumet de 2 mm em prata 925 italiana."
    },
  
    // ---------- PULSEIRAS MASCULINAS E FEMININAS ----------
    {
      id: 8,
      nome: "Pulseira 3 Trevos Pretos",
      categoria: ["pulseiras-masculinas", "pulseiras-femininas"],
      preco: 89.99,
      estoque: 1,
      imagem: "",
      descricao: "Pulseira em prata 925 italiana com 3 trevos pretos."
    },
    {
      id: 9,
      nome: "Pulseira 3 Trevos Brancos",
      categoria: ["pulseiras-masculinas", "pulseiras-femininas"],
      preco: 85.00,
      estoque: 2,
      imagem: "img/pulseira-3-trevos-brancos.jpg",
      descricao: "Pulseira em prata 925 italiana com 3 trevos brancos."
    },

    // ---------- LIMPEZA ----------
    {
      id: 10,
      nome: "Limpa Prata 35ML",
      categoria: "limpeza",
      preco: 23.00,
      estoque: 30,
      imagem: "",
      descricao: "Limpa prata de 35 ml para higienização e conservação de peças em prata 925.",
      destaques: [
        "Conteúdo: 35 ml",
        "Para higienização de peças em prata 925",
        "Consulte as instruções de uso na embalagem."
      ]
    }
  ];