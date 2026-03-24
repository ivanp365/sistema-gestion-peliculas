<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>📂 Categorías de Películas</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
    <h1>📂 Categorías de Películas</h1>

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

    <!-- Modal de Películas -->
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
            <button onclick="cerrarModal()" style="margin-top:20px; background:#ef4444; color:white; padding:10px 20px;">Cerrar</button>
        </div>
    </div>

    <script src="categorias/app_categorias.js"></script>
</body>
</html>