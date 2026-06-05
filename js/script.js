const btnTop = document.getElementById("btnTop");

window.addEventListener("scroll", () => {
    btnTop.style.display = window.scrollY > 350 ? "block" : "none";
});

btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        const menu = document.getElementById("menuPrincipal");
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getInstance(menu).hide();
        }
    });
});

// Catálogo cargado desde API
async function cargarCatalogo() {
    const contenedor = document.getElementById("catalogoApi");

    try {
        const res = await fetch("/api/servicios");
        const data = await res.json();

        contenedor.innerHTML = data.servicios.map(servicio => `
            <div class="col-12 col-md-6 col-lg-3">
                <article class="service-card">
                    <i class="${servicio.icono}"></i>
                    <h3>${servicio.nombre}</h3>
                    <p>${servicio.descripcion}</p>
                    <p class="precio">${servicio.precio}</p>
                </article>
            </div>
        `).join("");
    } catch (error) {
        contenedor.innerHTML = `
            <div class="col-12">
                <div class="alert alert-warning">
                    No se pudo cargar la API de servicios. Si abriste con doble clic, súbelo a Vercel o usa servidor local.
                </div>
            </div>
        `;
    }
}

cargarCatalogo();

// Login simulado con API y localStorage
const loginForm = document.getElementById("loginForm");
const estadoSesion = document.getElementById("estadoSesion");
const cerrarSesion = document.getElementById("cerrarSesion");

function actualizarSesion() {
    const usuario = localStorage.getItem("usuarioInVision");

    if (usuario) {
        estadoSesion.className = "alert alert-success mb-0";
        estadoSesion.textContent = `Sesión iniciada como: ${usuario}`;
    } else {
        estadoSesion.className = "alert alert-info mb-0";
        estadoSesion.textContent = "No hay sesión iniciada.";
    }
}

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, password })
    });

    const data = await res.json();

    if (data.estado === "ok") {
        localStorage.setItem("usuarioInVision", data.usuario);
        actualizarSesion();
        loginForm.reset();
    } else {
        estadoSesion.className = "alert alert-danger mb-0";
        estadoSesion.textContent = data.mensaje;
    }
});

cerrarSesion.addEventListener("click", () => {
    localStorage.removeItem("usuarioInVision");
    actualizarSesion();
});

actualizarSesion();

// Encuesta con API
const encuestaForm = document.getElementById("encuestaForm");
const respuestaEncuesta = document.getElementById("respuestaEncuesta");

encuestaForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const datos = {
        nombre: document.getElementById("nombreEncuesta").value,
        calificacion: document.getElementById("calificacion").value,
        comentario: document.getElementById("comentario").value
    };

    const res = await fetch("/api/encuesta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    });

    const data = await res.json();
    respuestaEncuesta.textContent = JSON.stringify(data, null, 2);
    encuestaForm.reset();
});

// Botón probar API
document.getElementById("probarApi").addEventListener("click", async () => {
    const output = document.getElementById("apiOutput");
    const res = await fetch("/api/servicios");
    const data = await res.json();
    output.textContent = JSON.stringify(data, null, 2);
});
