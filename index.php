<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎥 Sistema de Películas</title>
    <link rel="stylesheet" href="estilos.css">
    <style>
        .menu {
            display: flex;
            gap: 15px;
            margin-bottom: 30px;
            background: white;
            padding: 12px;
            border-radius: 12px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }
        .menu button {
            flex: 1;
            padding: 16px;
            font-size: 17px;
            font-weight: 600;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s;
        }
        .menu button.activo {
            background: #1e40af;
            color: white;
        }
        .vista {
            display: none;
        }
        .vista.activo {
            display: block;
        }
    </style>
</head>
<body>
    <h1>🎥 Sistema de Gestión de Películas</h1>

    <!-- Menú Principal -->
    <div class="menu">
        <button id="btnPeliculas" class="activo">🎬 Películas</button>
        <button id="btnCategorias">📂 Categorías</button>
    </div>

    <!-- Vista Películas -->
    <div id="vistaPeliculas" class="vista activo">
        <form id="formPelicula">
            <input type="text" id="codigo" placeholder="Código de la película (ej: TT1234567)" required>
            <input type="text" id="nombre" placeholder="Nombre de la película" required>
            <textarea id="detalle" rows="3" placeholder="Sinopsis o detalle (opcional)"></textarea>
            <select id="categoriaSelect" required>
                <option value="">-- Seleccione categoría --</option>
            </select>
            <button type="submit" id="btnAccion">Agregar Película</button>
            <button type="button" id="btnCancelar" style="display:none;">Cancelar</button>
        </form>

        <table>
            <thead>
                <tr>
                    <th>Código</th>
                    <th>Película</th>
                    <th>Detalle</th>
                    <th>Categoría</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="tbodyPeliculas"></tbody>
        </table>
    </div>

    <!-- Vista Categorías -->
    <div id="vistaCategorias" class="vista">
        <form id="formCategoria">
            <input type="text" id="nombreCategoria" placeholder="Nombre de la categoría (ej: Terror)" required>
            <button type="submit" id="btnAccionCat">Agregar Categoría</button>
            <button type="button" id="btnCancelarCat" style="display:none;">Cancelar</button>
        </form>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre de la Categoría</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="tbodyCategorias"></tbody>
        </table>

        <!-- Modal de Películas por Categoría -->
        <div id="modalPeliculas" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999;">
            <div style="background:white; margin:40px auto; width:90%; max-width:1000px; border-radius:12px; padding:25px; position:relative;">
                <button onclick="cerrarModal()" style="position:absolute; top:15px; right:20px; font-size:28px; background:none; border:none;">✕</button>
                <h2>Películas de: <span id="tituloModal" style="color:#1e40af;"></span></h2>
                <table style="width:100%; border-collapse:collapse; margin-top:15px;">
                    <thead>
                        <tr style="background:#1e40af; color:white;">
                            <th>Código</th>
                            <th>Nombre de la Película</th>
                            <th>Detalle</th>
                        </tr>
                    </thead>
                    <tbody id="tbodyPeliculasModal"></tbody>
                </table>
                <button onclick="cerrarModal()" style="margin-top:20px; background:#ef4444; color:white;">Cerrar</button>
            </div>
        </div>
    </div>

    <script src="app.js"></script>
</body>
</html>