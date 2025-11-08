// Lista de 30+ personas con su servicio
const providers = [
    { name: "Carlos Méndez", service: "Electricista", location: "CDMX", contact: "carlos.elec@gmail.com"},
    { name: "María Torres", service: "Diseñadora Gráfica", location: "Guadalajara", contact: "maria.design@gmail.com"},
    { name: "Luis Pérez", service: "Plomero", location: "Monterrey", contact: "luis.plomeria@gmail.com"},
    { name: "Ana López", service: "Programadora Web", location: "Querétaro", contact: "ana.dev@gmail.com"},
    { name: "Pedro Sánchez", service: "Carpintero", location: "Puebla", contact: "pedrocarp@gmail.com"},
    { name: "Valeria Ortiz", service: "Fotógrafa", location: "CDMX", contact: "valeriafoto@gmail.com"},
    { name: "Eduardo Díaz", service: "Entrenador Personal", location: "Toluca", contact: "edu.fit@gmail.com"},
    { name: "Sofía Ramos", service: "Diseñadora UX/UI", location: "Monterrey", contact: "sofiauiux@gmail.com"},
    { name: "Daniel Rivera", service: "Tatuador", location: "León", contact: "danieltattoo@gmail.com"},
    { name: "Isabella Gómez", service: "Chef a Domicilio", location: "Tijuana", contact: "isachef@gmail.com"},
    { name: "Hugo Navarro", service: "DJ para eventos", location: "CDMX", contact: "hugobeats@gmail.com"},
    { name: "Fernanda Ruiz", service: "Maquillista", location: "Hermosillo", contact: "fern.glow@gmail.com"},
    { name: "Miguel Campos", service: "Profesor de Inglés", location: "GDL", contact: "miguelenglish@gmail.com"},
    { name: "Sara Solís", service: "Costurera / Modista", location: "CDMX", contact: "saramodista@gmail.com"},
    { name: "Rodrigo Castañeda", service: "Mecánico", location: "Morelia", contact: "rodrimecanico@gmail.com"},
    { name: "Karina Vega", service: "Niñera", location: "Saltillo", contact: "karinacare@gmail.com"},
    { name: "Javier Romero", service: "Cerrajero", location: "CDMX", contact: "javicerra@gmail.com"},
    { name: "Elena Duarte", service: "Psicóloga", location: "GDL", contact: "duarte.psico@gmail.com"},
    { name: "Tomás Herrera", service: "Profesor de Guitarra", location: "Tijuana", contact: "tomasguitar@gmail.com"},
    { name: "Natalia Hoyos", service: "Masajista profesional", location: "CDMX", contact: "natmassage@gmail.com"},
    { name: "Arturo Ramos", service: "Fotógrafo", location: "Chihuahua", contact: "artphoto@gmail.com"},
    { name: "César Rivas", service: "Jardinería", location: "Monterrey", contact: "cesarplanta@gmail.com"},
    { name: "Alexa Paredes", service: "Marketing Digital", location: "Querétaro", contact: "alexamkt@gmail.com"},
    { name: "Marco León", service: "Editor de Video", location: "CDMX", contact: "marco.edits@gmail.com"},
    { name: "Julieta Pino", service: "Enfermera a domicilio", location: "Hidalgo", contact: "julietamed@gmail.com"},
    { name: "Omar Molina", service: "Reparación de PCs", location: "Campeche", contact: "omarcomputech@gmail.com"},
    { name: "Rosa Nieto", service: "Organizadora de eventos", location: "Puebla", contact: "rosaeventos@gmail.com"},
    { name: "Kevin Salgado", service: "Programador Móvil", location: "CDMX", contact: "kevapps@gmail.com"},
    { name: "Esteban Villarreal", service: "Mesero para eventos", location: "MTY", contact: "estebanmes@gmail.com"},
    { name: "Diana Cruz", service: "Community Manager", location: "CDMX", contact: "dianacm@gmail.com"},
    { name: "Lucía Medina", service: "Terapeuta Holística", location: "GDL", contact: "luciaterapia@gmail.com"},
    { name: "Pablo Treviño", service: "Profesor de Piano", location: "MTY", contact: "pablotre@gmail.com"}
];

// Render inicial
const container = document.getElementById("cardContainer");
const filterSelect = document.getElementById("filterSelect");

// Genera lista de opciones en el filtro
const services = [...new Set(providers.map(p => p.service))];
services.forEach(s => {
    const option = document.createElement("option");
    option.value = s;
    option.textContent = s;
    filterSelect.appendChild(option);
});

function renderCards(list) {
    container.innerHTML = "";
    list.forEach(person => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="https://i.pravatar.cc/150?u=${person.name}">
            <h3>${person.name}</h3>
            <p>${person.service}</p>
        `;
        card.onclick = () => openModal(person);
        container.appendChild(card);
    });
}
renderCards(providers);

// Modal
const modal = document.getElementById("infoModal");
function openModal(person) {
    document.getElementById("modalName").textContent = person.name;
    document.getElementById("modalService").textContent = "Servicio: " + person.service;
    document.getElementById("modalLocation").textContent = "Ubicación: " + person.location;
    document.getElementById("modalContact").textContent = "Contacto: " + person.contact;
    modal.style.display = "flex";
}
document.getElementById("closeModal").onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

// Búsqueda + Filtro
document.getElementById("searchInput").addEventListener("input", filter);
filterSelect.addEventListener("change", filter);

function filter() {
    const text = document.getElementById("searchInput").value.toLowerCase();
    const selected = filterSelect.value;

    const filtered = providers.filter(p =>
        (selected === "todos" || p.service === selected) &&
        (p.name.toLowerCase().includes(text) || p.service.toLowerCase().includes(text))
    );
    renderCards(filtered);
}

