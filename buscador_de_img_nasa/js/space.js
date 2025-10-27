document.getElementById('btnBuscar').addEventListener('click', async () => {
    const query = document.getElementById('inputBuscar').value.trim();
    if (!query) {
        alert('Por favor, ingresa un término de búsqueda.');
        return;
    }

    const apiKey = 'TU_CLAVE_DE_API'; // Reemplaza con tu clave de API
    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        mostrarResultados(data.collection.items);
    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
});

function mostrarResultados(items) {
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = ''; // Limpiar resultados anteriores

    if (!items || items.length === 0) {
        contenedor.innerHTML = '<p>No se encontraron resultados.</p>';
        return;
    }

    items.forEach(item => {
        const { data: [{ title, description, date_created }] } = item;
        const media = item.links.find(link => link.render === 'image');
        if (!media) return;

        const card = document.createElement('div');
        card.classList.add('col-md-4');

        card.innerHTML = `
            <div class="card mb-4">
                <img src="${media.href}" class="card-img-top" alt="${title}">
                <div class="card-body">
                    <h5 class="card-title">${title}</h5>
                    <p class="card-text">${description || 'No hay descripción disponible.'}</p>
                    <p class="card-text"><small class="text-muted">Fecha: ${date_created || 'Desconocida'}</small></p>
                </div>
            </div>
        `;

        contenedor.appendChild(card);
    });
}
