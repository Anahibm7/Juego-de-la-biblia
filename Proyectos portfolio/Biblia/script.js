const versiculos = [
  {
    texto: "Jehová es mi pastor; nada me faltará.",
    referencia: "Salmos 23:1"
  },
  {
    texto: "Todo lo puedo en Cristo que me fortalece.",
    referencia: "Filipenses 4:13"
  },
  {
    texto: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.",
    referencia: "Juan 3:16"
  },
  {
    texto: "El Señor es mi luz y mi salvación; ¿de quién temeré?",
    referencia: "Salmos 27:1"
  },
  {
    texto: "Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces.",
    referencia: "Jeremías 33:3"
  },
  {
    texto: "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.",
    referencia: "Mateo 6:33"
  },
  {
    texto: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.",
    referencia: "Salmos 91:1"
  },
  {
    texto: "Confía en Jehová con todo tu corazón, y no te apoyes en tu propia prudencia.",
    referencia: "Proverbios 3:5"
  },
  {
    texto: "El amor sea sin fingimiento; aborreced lo malo, seguid lo bueno.",
    referencia: "Romanos 12:9"
  },
  {
    texto: "El temor de Jehová es el principio de la sabiduría.",
    referencia: "Proverbios 9:10"
  }
];

function mostrarVersiculo() {
  const random = Math.floor(Math.random() * versiculos.length);
  const v = versiculos[random];
  
  document.getElementById("versiculo").innerHTML = `
    <p>"${v.texto}"</p>
    <p><strong>${v.referencia}</strong></p>
  `;
}
