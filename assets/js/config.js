window.WEDDING_CONFIG = {
  // Nomes do casal, usados no título, no rodapé e na mensagem do WhatsApp.
  names: ["Gab", "Jess"],

  // Data e horário. dateISO alimenta a contagem regressiva e o link de agenda.
  dateISO: "2027-03-06T16:00:00-03:00",
  dateLabel: "Sábado, 6 de março de 2027",
  dateShort: "06.03.2027",
  time: "Cerimônia às 16h",

  ceremonyVenue: "Deck de acesso à praia",
  ceremonyAddress: "R. Ubatuba, 730 — Praia do Ervino, São Francisco do Sul/SC",
  celebrationVenue: "Morada Sol e Mar",
  celebrationAddress: "R. Itajuba — Praia do Ervino, São Francisco do Sul/SC",

  arrivalNote: "Chegue às 15h30. A BR costuma ter trânsito, então saia com folga.",
  dressCode: "Leve, confortável e com um pé no boho. Só pedimos que evite branco e verde-oliva.",

  // Deixe vazio para não mostrar prazo. Ex.: "31 de janeiro".
  rsvpDeadline: "",
  // Código do país + DDD + número, só dígitos.
  whatsappNumber: "5547991919791",

  pixKey: "ece4ae59-37ac-4a8b-b2b2-da9393e094f4",
  pixName: "JESSICA DE BORBA",
  pixCity: "Sao Paulo",
  // Código "Pix copia e cola" do QR Code em assets/img/pix.jpeg.
  pixCopyPaste: "00020126580014br.gov.bcb.pix0136ece4ae59-37ac-4a8b-b2b2-da9393e094f45204000053039865802BR5916JESSICA DE BORBA6009Sao Paulo62290525REC6B21D11C8DF1D3072162496304BAA5",

  // icon: chave de assets/js/gift-icons.js
  gifts: [
    { title: "Banho de ervas para renovar as energias", amount: 50, icon: "ervas" },
    { title: "Mensalidade do streaming pirata", amount: 60, icon: "streaming" },
    { title: "Fundo para comprar mais plantas", amount: 80, icon: "plantas" },
    { title: "Reposição do estoque de velas", amount: 100, icon: "velas" },
    { title: "Um estoque de tintas para alimentar a artista interior", amount: 150, icon: "tintas" },
    { title: "Uma sessão de terapia de casal", amount: 200, icon: "terapia" },
    { title: "Patrocínio do próximo projeto artesanal que não vai dar lucro", amount: 250, icon: "artesanal" },
    { title: "Um fundo para comprar coisas desnecessárias na Shopee", amount: 300, icon: "compras" },
    { title: "Um dia de princesa para cada esposa", amount: 400, icon: "princesa" },
    { title: "Uma contribuição para a aposentadoria dos gatos e cachorros", amount: 500, icon: "pets" },
    { title: "Um patrocínio para a próxima tatuagem", amount: 600, icon: "tatuagem" },
    { title: "Bancar por um mês os remédios controlados das noivas", amount: 700, icon: "remedios" },
    { title: "Anuidade do seguro de vida da família", amount: 800, icon: "seguro" },
    { title: "Conserto da lataria do Ruanito (nosso carro)", amount: 1000, icon: "carro" },
    { title: "Bancar um passeio na lua de mel das noivas", amount: 1500, icon: "passeio" },
    { title: "Liberdade para reclamar do casamento", amount: 2000, icon: "reclamar" },
    { title: "Uma ajudinha para a futura inseminação", amount: 2500, icon: "bebe" }
  ],

  palette: [
    {
      group: "Base neutra",
      colors: [
        { name: "Areia clara", hex: "#EDE0D4" },
        { name: "Linho natural", hex: "#DFC7B2" },
        { name: "Champanhe rosé", hex: "#E6BBA6" },
        { name: "Amêndoa quente", hex: "#C9A68A" }
      ]
    },
    {
      group: "Terrosos e rosados",
      colors: [
        { name: "Pêssego coral", hex: "#E49B7A" },
        { name: "Telha suave", hex: "#C66D51" },
        { name: "Terracota rosado", hex: "#B35A42" },
        { name: "Rosa queimado", hex: "#D47A84" }
      ]
    },
    {
      group: "Pontos de cor",
      colors: [
        { name: "Coral vivo", hex: "#E86F68" },
        { name: "Lavanda", hex: "#B49FCC" },
        { name: "Azul céu", hex: "#6CA6CD" },
        { name: "Ouro solar", hex: "#E8B84B" }
      ]
    }
  ]
};
