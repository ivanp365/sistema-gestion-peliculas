// ===================== APP CATEGORÍAS - VERSIÓN SIMPLE =====================
let categorias = [];
let editando = false;
let idActual = 0;

window.onload = () => {
    listarCategorias();
    document.getElementById("formCategoria").addEventListener("submit", manejarFormulario);
    document.getElementById("btnCancelarCat").addEventListener("click", cancelarEdicion);
};

async function listarCategorias() {
    try {
        const res = await fetch('../api/categorias/listar.php');
        if (!res.ok) throw new Error("Error en servidor");
        categorias = await res.json();
        renderizarTabla();
    } catch (e) {
        console.error(e);
        alert("No se pudo cargar las categorías. Revisa la consola (F12)");
    }
}

function renderizarTabla() {
    const tbody = document.getElementById("tbodyCategorias");
    tbody.innerHTML = "";

    categorias.forEach(cat => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${cat.id_categoria}</td>
            <td>${cat.nombre_categoria}</td>
            <td>
                <button onclick="verCategoria(${cat.id_categoria})">👁</button>
                <button onclick="editarCategoria(${cat.id_categoria})">✏</button>
                <button onclick="verPeliculasDeCategoria(${cat.id_categoria})">📽️</button>
                <button onclick="eliminarCategoria(${cat.id_categoria})">🗑</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function manejarFormulario(e) {
    e.preventDefault();
    const nombre = document.getElementById("nombreCategoria").value.trim();
    if (!nombre) return alert("Escribe un nombre");

    const datos = { nombre_categoria: nombre };

    if (editando) {
        await actualizarCategoria(datos);
    } else {
        await agregarCategoria(datos);
    }
}

async function agregarCategoria(datos) {
    const res = await fetch('../api/categorias/agregar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) {
        listarCategorias();
        cancelarEdicion();
    }
}

async function actualizarCategoria(datos) {
    datos.id_categoria = idActual;
    const res = await fetch('../api/categorias/actualizar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) {
        listarCategorias();
        cancelarEdicion();
    }
}

function editarCategoria(id) {
    const cat = categorias.find(c => c.id_categoria === id);
    if (!cat) return;
    document.getElementById("nombreCategoria").value = cat.nombre_categoria;
    editando = true;
    idActual = id;
    document.getElementById("btnAccionCat").textContent = "Actualizar";
    document.getElementById("btnCancelarCat").style.display = "inline-block";
}

function cancelarEdicion() {
    editando = false;
    document.getElementById("formCategoria").reset();
    document.getElementById("btnAccionCat").textContent = "Agregar Categoría";
    document.getElementById("btnCancelarCat").style.display = "none";
}

function verCategoria(id) {
    const cat = categorias.find(c => c.id_categoria === id);
    if (cat) alert(`ID: ${cat.id_categoria}\nCategoría: ${cat.nombre_categoria}`);
}

// Modal de películas
async function verPeliculasDeCategoria(id) {
    const cat = categorias.find(c => c.id_categoria === id);
    document.getElementById("tituloModal").textContent = cat ? cat.nombre_categoria : "";

    try {
        const res = await fetch('../api/peliculas/listar_por_categoria.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_categoria: id })
        });
        const peliculas = await res.json();

        const tbody = document.getElementById("tbodyPeliculasModal");
        tbody.innerHTML = "";

        if (peliculas.length === 0) {
            tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;padding:20px;">No hay películas en esta categoría</td></tr>`;
        } else {
            peliculas.forEach(p => {
                const tr = document.createElement("tr");
                tr.innerHTML = `<td>${p.codigo}</td><td>${p.nombre}</td><td>${p.detalle || '—'}</td>`;
                tbody.appendChild(tr);
            });
        }
        document.getElementById("modalPeliculas").style.display = "block";
    } catch (e) {
        alert("Error al cargar las películas");
    }
}

function cerrarModal() {
    document.getElementById("modalPeliculas").style.display = "none";
}

async function eliminarCategoria(id) {
    if (!confirm("¿Eliminar esta categoría?\nSi tiene películas no se podrá borrar.")) return;

    const res = await fetch('../api/categorias/eliminar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_categoria: id })
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) listarCategorias();
}