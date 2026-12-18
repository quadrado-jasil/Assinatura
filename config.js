/*
 * ============================================================
 *  CONFIGURAÇÃO DAS ASSINATURAS JASIL
 * ============================================================
 *  Para mudar o logótipo ou o banner de toda a equipa basta
 *  substituir o ficheiro de imagem no repositório (mantendo o
 *  mesmo nome) ou alterar o caminho aqui em baixo.
 *
 *  - banner: null  -> a assinatura fica sem banner
 *  - tagline: []   -> sem frase ao lado do logótipo
 * ============================================================
 */
window.ASSINATURA_CONFIG = {
  // Endereço público onde as imagens estão alojadas.
  // Deixe vazio ("") para usar automaticamente o endereço desta página
  // (GitHub Pages). Só é usado o valor abaixo quando a página é aberta
  // diretamente do disco (file://).
  baseUrl: "",
  baseUrlFallback: "https://quadrado-jasil.github.io/Assinatura/",

  website: "www.jasil.com",
  websiteUrl: "https://www.jasil.com",
  dominioEmail: "jasil.com",

  morada: "Parque Industrial de Adaúfe Lote i-6, 4710-571 Braga, Portugal",
  moradaUrl: "https://maps.google.com/?q=Parque+Industrial+de+Ada%C3%BAfe+Lote+i-6+4710-571+Braga",

  // Largura (px) com que as imagens aparecem no e-mail.
  // A altura é calculada automaticamente a partir da imagem.
  larguraLogo: 170,
  larguraBanner: 570,

  disclaimer:
    "This message may contain confidential or privileged information. If you are not the addressed or authorized person to receive this message, you must not use, copy, disclose or take any action based on it. If you have received this message by mistake, please advise the sender immediately by replying the e-mail and then deleting it.<br><br>Thank you for your cooperation.",

  empresas: {
    industrial: {
      nome: "JASIL Industrial",
      logo: "JASIL-INDUSTRIAL.png",
      banner: "industrial.jpg",
      cor: "#C8102E",
      tagline: ["ACCURATELY", "MADE IN PORTUGAL"]
    },
    comercial: {
      nome: "JASIL Commercial",
      logo: "JASIL-COMERCIAL.png",
      banner: "comercial.jpg",
      cor: "#E99A0B",
      tagline: ["ACCURATELY", "MADE IN PORTUGAL"]
    },
    group: {
      nome: "JASIL Group",
      logo: "JASIL-GROUP.png",
      banner: "group.jpg",
      cor: "#12994A",
      tagline: ["ACCURATELY", "MADE IN PORTUGAL"]
    }
  }
};
