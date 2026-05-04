const modulos = [
  {
    titulo: "Redes Locales",
    descripcion: "Apuntes sobre direccionamiento IP, subnetting, VLANs, switches y routers.",
    enlace: "#"
  },
  {
    titulo: "Servicios en Red",
    descripcion: "DHCP, DNS, FTP, correo, servidores web y administración de servicios.",
    enlace: "#"
  },
  {
    titulo: "Seguridad Informática",
    descripcion: "Conceptos básicos de seguridad, copias de seguridad, malware y protección.",
    enlace: "#"
  },
  {
    titulo: "Aplicaciones Web",
    descripcion: "HTML, CSS, JavaScript, XML, JSON y desarrollo de interfaces web.",
    enlace: "#"
  }
];

const contenedor = document.getElementById("modulosContainer");

modulos.forEach(modulo => {
  const card = document.createElement("article");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${modulo.titulo}</h3>
    <p>${modulo.descripcion}</p>
    <a href="${modulo.enlace}">Entrar →</a>
  `;

  contenedor.appendChild(card);
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
