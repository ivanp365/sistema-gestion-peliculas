// =============================================
// APP UNIFICADO - SINGLE PAGE APPLICATION (SPA)
// =============================================

let currentView = 'peliculas';

// Cambiar entre vistas
function cambiarVista(vista) {
    currentView = vista;

    document.querySelectorAll('.vista').forEach(v => v.classList.remove('activo'));
    document.getElementById('vista' + vista.charAt(0).toUpperCase() + vista.slice(1)).classList.add('activo');

    document.querySelectorAll('.menu button').forEach(btn => btn.classList.remove('activo'));
    document.getElementById('btn' + vista.charAt(0).toUpperCase() + vista.slice(1)).classList.add('activo');
}

// ===================== INICIALIZACIÓN =====================
window.onload = () => {
    // Menú
    document.getElementById('btnPeliculas').addEventListener('click', () => cambiarVista('peliculas'));
    document.getElementById('btnCategorias').addEventListener('click', () => cambiarVista('categorias'));

    // Cargar datos iniciales
    cargarCategoriasEnSelect();
    listarPeliculas();
    listarCategorias();

    // Formulario Películas
    document.getElementById('formPelicula').addEventListener('submit', manejarFormularioPelicula);
    document.getElementById('btnCancelar').addEventListener('click', cancelarEdicionPelicula);

    // Formulario Categorías
    document.getElementById('formCategoria').addEventListener('submit', manejarFormularioCategoria);
    document.getElementById('btnCancelarCat').addEventListener('click', cancelarEdicionCategoria);
};

// ===================== CATEGORÍAS =====================
let categorias = [];
let editandoCat = false;
let idActualCat = 0;

async function listarCategorias() {
    try {
        const res = await fetch('/proy/api/categorias/listar.php');
        categorias = await res.json();
        renderizarTablaCategorias();
    } catch (e) {
        console.error(e);
    }
}

function renderizarTablaCategorias() {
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

async function manejarFormularioCategoria(e) {
    e.preventDefault();
    const nombre = document.getElementById("nombreCategoria").value.trim();
    if (!nombre) return alert("Escribe un nombre de categoría");

    const datos = { nombre_categoria: nombre };

    if (editandoCat) {
        await actualizarCategoria(datos);
    } else {
        await agregarCategoria(datos);
    }
}

async function agregarCategoria(datos) {
    const res = await fetch('/proy/api/categorias/agregar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) {
        listarCategorias();
        cancelarEdicionCategoria();
    }
}

async function actualizarCategoria(datos) {
    datos.id_categoria = idActualCat;
    const res = await fetch('/proy/api/categorias/actualizar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) listarCategorias();
}

function verCategoria(id) {
    const cat = categorias.find(c => parseInt(c.id_categoria) === parseInt(id));
    if (cat) alert(`ID: ${cat.id_categoria}\nNombre: ${cat.nombre_categoria}`);
}

function editarCategoria(id) {
    const cat = categorias.find(c => parseInt(c.id_categoria) === parseInt(id));
    if (!cat) return alert("Categoría no encontrada");

    document.getElementById("nombreCategoria").value = cat.nombre_categoria;
    editandoCat = true;
    idActualCat = parseInt(id);
    document.getElementById("btnAccionCat").textContent = "Actualizar Categoría";
    document.getElementById("btnCancelarCat").style.display = "inline-block";
}

function cancelarEdicionCategoria() {
    editandoCat = false;
    document.getElementById("formCategoria").reset();
    document.getElementById("btnAccionCat").textContent = "Agregar Categoría";
    document.getElementById("btnCancelarCat").style.display = "none";
}

async function eliminarCategoria(id) {
    if (!confirm("¿Eliminar esta categoría?\nSi tiene películas no se podrá borrar.")) return;

    const res = await fetch('/proy/api/categorias/eliminar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_categoria: id })
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) listarCategorias();
}

// ===================== PELÍCULAS =====================
let peliculas = [];
let editandoPeli = false;
let codigoActual = '';

async function cargarCategoriasEnSelect() {
    try {
        const res = await fetch('/proy/api/categorias/listar.php');
        const cats = await res.json();
        const select = document.getElementById('categoriaSelect');
        select.innerHTML = '<option value="">-- Seleccione categoría --</option>';
        cats.forEach(cat => {
            const opt = document.createElement('option');
            opt.value = cat.id_categoria;
            opt.textContent = cat.nombre_categoria;
            select.appendChild(opt);
        });
    } catch (e) {}
}

async function listarPeliculas() {
    try {
        const res = await fetch('/proy/api/peliculas/listar.php');
        peliculas = await res.json();
        renderizarTablaPeliculas();
    } catch (e) {}
}

function renderizarTablaPeliculas() {
    const tbody = document.getElementById('tbodyPeliculas');
    tbody.innerHTML = "";

    if (peliculas.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:40px;color:#666;">No hay películas registradas</td></tr>`;
        return;
    }

    peliculas.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.codigo}</td>
            <td>${p.nombre}</td>
            <td>${p.detalle || '—'}</td>
            <td>${p.nombre_categoria || 'Sin categoría'}</td>
            <td>
                <button onclick="verPelicula('${p.codigo}')" title="Ver">👁</button>
                <button onclick="editarPelicula('${p.codigo}')" title="Editar">✏</button>
                <button onclick="eliminarPelicula('${p.codigo}')" title="Eliminar">🗑</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function manejarFormularioPelicula(e) {
    e.preventDefault();
    const codigo = document.getElementById('codigo').value.trim();
    const nombre = document.getElementById('nombre').value.trim();
    const detalle = document.getElementById('detalle').value.trim();
    const id_categoria = document.getElementById('categoriaSelect').value;

    if (!codigo || !nombre || !id_categoria) {
        return alert("Código, Nombre y Categoría son obligatorios");
    }

    const datos = {
        codigo: codigo,
        nombre: nombre,
        detalle: detalle,
        id_categoria: parseInt(id_categoria)
    };

    if (editandoPeli) {
        await actualizarPelicula(datos);
    } else {
        await agregarPelicula(datos);
    }
}

async function agregarPelicula(datos) {
    const res = await fetch('/proy/api/peliculas/agregar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) {
        listarPeliculas();
        cancelarEdicionPelicula();
    }
}

async function actualizarPelicula(datos) {
    datos.codigo = codigoActual;
    const res = await fetch('/proy/api/peliculas/actualizar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) listarPeliculas();
}

function editarPelicula(codigo) {
    const peli = peliculas.find(p => p.codigo === codigo);
    if (!peli) return;

    document.getElementById('codigo').value = peli.codigo;
    document.getElementById('codigo').readOnly = true;
    document.getElementById('nombre').value = peli.nombre;
    document.getElementById('detalle').value = peli.detalle || '';
    document.getElementById('categoriaSelect').value = peli.id_categoria;

    editandoPeli = true;
    codigoActual = codigo;
    document.getElementById('btnAccion').textContent = 'Actualizar Película';
    document.getElementById('btnCancelar').style.display = 'inline-block';
}

function cancelarEdicionPelicula() {
    editandoPeli = false;
    codigoActual = '';
    document.getElementById('formPelicula').reset();
    document.getElementById('codigo').readOnly = false;
    document.getElementById('btnAccion').textContent = 'Agregar Película';
    document.getElementById('btnCancelar').style.display = 'none';
}

function verPelicula(codigo) {
    const peli = peliculas.find(p => p.codigo === codigo);
    if (peli) {
        alert(`CÓDIGO: ${peli.codigo}\n\nPELÍCULA: ${peli.nombre}\n\nDETALLE: ${peli.detalle || 'Sin detalle'}\n\nCATEGORÍA: ${peli.nombre_categoria}`);
    }
}

async function eliminarPelicula(codigo) {
    if (!confirm("¿Eliminar esta película?")) return;

    const res = await fetch('/proy/api/peliculas/eliminar.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo })
    });
    const json = await res.json();
    alert(json.message);
    if (json.success) listarPeliculas();
}

// ===================== MODAL PELÍCULAS POR CATEGORÍA =====================
async function verPeliculasDeCategoria(id) {
    const cat = categorias.find(c => parseInt(c.id_categoria) === parseInt(id));
    document.getElementById("tituloModal").textContent = cat ? cat.nombre_categoria : "";

    try {
        const res = await fetch('/proy/api/peliculas/listar_por_categoria.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_categoria: id })
        });
        const pelis = await res.json();

        const tbody = document.getElementById("tbodyPeliculasModal");
        tbody.innerHTML = "";

        if (pelis.length === 0) {
            tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;padding:30px;">No hay películas en esta categoría</td></tr>`;
        } else {
            pelis.forEach(p => {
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