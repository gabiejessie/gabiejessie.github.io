// Ilustrações dos presentes: traço fino, viewBox 0 0 48 48, cor herdada do card.
// Para usar num presente, coloque a chave em `icon` no config.js.
window.GIFT_ICONS = {
  // tigela com ervas e vapor
  ervas: `
    <path d="M10 26h28c0 6.6-6.3 12-14 12S10 32.6 10 26z"/>
    <path d="M20 26c-2-5 0-10 5-12 1 5-1 9-5 12z"/>
    <path d="M28 26c1-4 4-6 8-6-1 4-4 6-8 6z"/>
    <path d="M17 13c-2-2 2-4 0-6M31 13c-2-2 2-4 0-6"/>`,

  // TV com play e tapa-olho pirata
  streaming: `
    <rect x="7" y="11" width="34" height="23" rx="3"/>
    <path d="M18 41h12M24 34v7"/>
    <path d="M21 18l8 4.5-8 4.5z"/>
    <path d="M35 6l-4 5M13 6l4 5"/>`,

  // vaso com muda
  plantas: `
    <path d="M13 30h22M15 30l2 10h14l2-10"/>
    <path d="M24 30V18"/>
    <path d="M24 23c-5 0-8-3-8-8 5 0 8 3 8 8z"/>
    <path d="M24 19c0-5 3-8 8-8 0 5-3 8-8 8z"/>`,

  // duas velas acesas
  velas: `
    <rect x="17" y="20" width="10" height="20" rx="1.5"/>
    <path d="M22 9c3 4 3 7 0 8-3-1-3-4 0-8zM22 17v3"/>
    <path d="M17 24c2 0 2 3 4 3"/>
    <rect x="30" y="27" width="7" height="13" rx="1.5"/>
    <path d="M33.5 19.5c2 2.5 2 4.5 0 5.5-2-1-2-3 0-5.5z"/>
    <path d="M12 40h28"/>`,

  // paleta de pintura com pincel
  tintas: `
    <path d="M23 8C14 8 7 14.5 7 22.5 7 29 11.5 33 16 33c3 0 3 3 5 5s6 1 9 0c7-3 10-9 10-15.5C40 14 32 8 23 8z"/>
    <circle cx="15" cy="20" r="2.2"/>
    <circle cx="22" cy="14.5" r="2.2"/>
    <circle cx="30" cy="16" r="2.2"/>
    <circle cx="33" cy="24" r="2.2"/>
    <path d="M27 33l12 9"/>`,

  // dois balões de conversa com coração
  terapia: `
    <path d="M9 9h19a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H17l-6 5v-5H9a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3z"/>
    <path d="M35 19h4a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-2v5l-5-5h-8a3 3 0 0 1-3-3v-3"/>
    <path d="M18.5 21c-3-2-4.5-3.7-4.5-5.3a2.2 2.2 0 0 1 4.5-.8 2.2 2.2 0 0 1 4.5.8c0 1.6-1.5 3.3-4.5 5.3z"/>`,

  // novelo com agulhas de tricô
  artesanal: `
    <circle cx="21" cy="29" r="11"/>
    <path d="M12 24c6 2 12 8 14 15M14 35c5-6 11-10 17-11M17 19c4 4 7 10 7 20"/>
    <path d="M30 6l6 18M41 8l-9 15"/>
    <circle cx="30" cy="6" r="1.2"/><circle cx="41" cy="8" r="1.2"/>`,

  // sacola de compras com brilho
  compras: `
    <path d="M11 18h24l-2 22H13z"/>
    <path d="M18 18v-3a5 5 0 0 1 10 0v3"/>
    <path d="M38 8v6M35 11h6M41 20v3M39.5 21.5h3"/>`,

  // coroa
  princesa: `
    <path d="M9 34L7 17l9 7 8-11 8 11 9-7-2 17z"/>
    <path d="M9 39h30"/>
    <circle cx="24" cy="28" r="1.6"/><circle cx="17" cy="29" r="1.2"/><circle cx="31" cy="29" r="1.2"/>`,

  // pegada
  pets: `
    <path d="M24 41c-5.5 0-9.5-2.3-9.5-6.5 0-5 4.5-9.5 9.5-9.5s9.5 4.5 9.5 9.5c0 4.2-4 6.5-9.5 6.5z"/>
    <ellipse cx="12.5" cy="22" rx="3" ry="3.8"/>
    <ellipse cx="19.5" cy="13.5" rx="3" ry="3.8"/>
    <ellipse cx="28.5" cy="13.5" rx="3" ry="3.8"/>
    <ellipse cx="35.5" cy="22" rx="3" ry="3.8"/>`,

  // coração com flecha (flash de tatuagem)
  tatuagem: `
    <path d="M24 38C14 31 9 26 9 19.5a7 7 0 0 1 15-3 7 7 0 0 1 15 3C39 26 34 31 24 38z"/>
    <path d="M7 37L41 11M41 11l-6.5.8M41 11l-.8 6.5"/>
    <path d="M7 37l4.5-.5M7 37l.5-4.5M9.5 35l4.5-.5M9.5 35l.5-4.5"/>`,

  // cápsula e comprimido
  remedios: `
    <path d="M15 33.5a6 6 0 0 1 0-8.5L24.5 15.5a6 6 0 0 1 8.5 8.5L23.5 33.5a6 6 0 0 1-8.5 0z"/>
    <path d="M19.8 20.3l8.5 8.5"/>
    <circle cx="36" cy="36" r="4.5"/>
    <path d="M32.8 39.2l6.4-6.4"/>`,

  // escudo com coração
  seguro: `
    <path d="M24 6l14 5v10c0 9-6 16-14 19-8-3-14-10-14-19V11z"/>
    <path d="M24 29c-4-2.7-6-4.8-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2.2-2 4.3-6 7z"/>`,

  // carrinho com curativo (o Ruanito)
  carro: `
    <path d="M10.5 32H7v-7l5-8h19l7 8h3v7h-3.5M17.5 32h13"/>
    <circle cx="14" cy="32" r="3.5"/><circle cx="34" cy="32" r="3.5"/>
    <path d="M12.5 25h25M22 17v8"/>
    <path d="M25 9l6 6M28.5 7.5l-5 9"/>`,

  // veleiro nas ondas
  passeio: `
    <path d="M9 33h30l-4 6H13z"/>
    <path d="M24 7v26"/>
    <path d="M26 9l11 19H26z"/>
    <path d="M22 13v15h-9z"/>
    <path d="M6 44c3-2 5-2 8 0s5 2 8 0 5-2 8 0 5 2 8 0"/>`,

  // megafone
  reclamar: `
    <path d="M10 19h6l14-8v26l-14-8h-6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z"/>
    <path d="M14 29l2.5 9h4L18 29"/>
    <path d="M35 18c2 2 2 10 0 12M39 14c4 4.5 4 15.5 0 20"/>`,

  // body de bebê com coração
  bebe: `
    <path d="M18 8h12l7 6-4 5-3-2v23H18V17l-3 2-4-5z"/>
    <path d="M21 8c0 2 1.4 3.2 3 3.2S27 10 27 8"/>
    <path d="M24 28c-3-2-4.5-3.6-4.5-5.2a2.2 2.2 0 0 1 4.5-.8 2.2 2.2 0 0 1 4.5.8c0 1.6-1.5 3.2-4.5 5.2z"/>
    <circle cx="22" cy="37" r=".9"/><circle cx="26" cy="37" r=".9"/>`
};
