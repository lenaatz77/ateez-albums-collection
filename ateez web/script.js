// ----------------------------
// DATOS DE ÁLBUMES
// ----------------------------
const albumes = [
    {
        titulo: "Treasure EP.1",
        fecha: "2018-10-24",
        imagen: "imagenes/ateeztreasureep1.jpg",
        estado: "" // "have" o "want"
    },
    {
        titulo: "Treasure EP.2",
        fecha: "2019-01-15",
        imagen: "album2.jpg",
        estado: ""
    },
    {
        titulo: "Treasure EP.3",
        fecha: "2019-04-29",
        imagen: "album3.jpg",
        estado: ""
    }
];

// ----------------------------
// REFERENCIAS DEL DOM
// ----------------------------
const albumContainer = document.getElementById("album-container");
const modal = document.getElementById("album-modal");
const modalImg = document.getElementById("album-img");
const modalTitle = document.getElementById("album-title");
const modalDate = document.getElementById("album-date");
const modalSongs = document.getElementById("album-songs"); // NUEVO: contenedor de canciones
const closeModal = document.getElementById("close-modal");

const homeBtn = document.getElementById("home-btn");
const homeMenu = document.getElementById("home-menu");
const showHave = document.getElementById("show-have");
const showWant = document.getElementById("show-want");
const showAll = document.getElementById("show-all");

// ----------------------------
// FUNCIONES
// ----------------------------

// Crear álbumes en el DOM
function mostrarAlbumes(lista) {
    albumContainer.innerHTML = ""; // limpiar
    lista.forEach((alb, index) => {
        const div = document.createElement("div");
        div.classList.add("album");
        if(alb.estado) div.classList.add(alb.estado);
        div.dataset.index = index;

        div.innerHTML = `
            <img src="${alb.imagen}" alt="${alb.titulo}">
            <h3>${alb.titulo}</h3>
            <div>
                <button class="album-btn have">Lo tengo</button>
                <button class="album-btn want">Lo quiero</button>
                <button class="album-btn remove">Quitar</button>
            </div>
        `;

        // Click en álbum -> abrir modal con fecha y canciones
        div.addEventListener("click", () => {
            modal.style.display = "block";
            modalImg.src = alb.imagen;
            modalTitle.textContent = alb.titulo;
            modalDate.textContent = `Fecha de lanzamiento: ${alb.fecha}`;

            // Mostrar canciones
            modalSongs.innerHTML = "<h3>Canciones:</h3>";
            const ul = document.createElement("ul");
            alb.canciones.forEach(cancion => {
                const li = document.createElement("li");
                li.textContent = cancion;
                ul.appendChild(li);
            });
            modalSongs.appendChild(ul);
        });

        // Botones
        div.querySelector(".have").addEventListener("click", e => {
            e.stopPropagation();
            alb.estado = "have";
            mostrarAlbumes(albumes);
        });
        div.querySelector(".want").addEventListener("click", e => {
            e.stopPropagation();
            alb.estado = "want";
            mostrarAlbumes(albumes);
        });
        div.querySelector(".remove").addEventListener("click", e => {
            e.stopPropagation();
            alb.estado = "";
            mostrarAlbumes(albumes);
        });

        albumContainer.appendChild(div);
    });
}

// ----------------------------
// EVENTOS MODAL
// ----------------------------
closeModal.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => {
    if(e.target === modal) modal.style.display = "none";
});

// ----------------------------
// EVENTOS HOME
// ----------------------------
homeBtn.addEventListener("click", () => {
    homeMenu.style.display = homeMenu.style.display === "block" ? "none" : "block";
});

showHave.addEventListener("click", () => {
    mostrarAlbumes(albumes.filter(a => a.estado === "have"));
    homeMenu.style.display = "none";
});

showWant.addEventListener("click", () => {
    mostrarAlbumes(albumes.filter(a => a.estado === "want"));
    homeMenu.style.display = "none";
});

showAll.addEventListener("click", () => {
    mostrarAlbumes(albumes);
    homeMenu.style.display = "none";
});

// ----------------------------
// INICIO
// ----------------------------
mostrarAlbumes(albumes);
