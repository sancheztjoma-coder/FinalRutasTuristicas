// Encapsula el uso de Leaflet (OpenStreetMap) para dibujar la ruta
app.service("MapaServicio", function () {
    let mapa = null;
    let capa = null;

    this.iniciar = (idContenedor) => {
        if (mapa) return;
        mapa = L.map(idContenedor).setView([20, 0], 2);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(mapa);
        capa = L.layerGroup().addTo(mapa);
    };

    this.refrescar = () => {
        if (mapa) mapa.invalidateSize();
    };

    this.mostrarCiudad = (ciudad) => {
        if (!mapa || !ciudad) return;
        capa.clearLayers();
        mapa.setView([Number(ciudad.latitud), Number(ciudad.longitud)], 12);
    };

    this.mostrarParadas = (paradas, ciudad) => {
        if (!mapa) return;
        if (!paradas || paradas.length === 0) {
            this.mostrarCiudad(ciudad);
            return;
        }
        capa.clearLayers();
        const puntos = [];
        paradas.forEach(p => {
            const punto = [Number(p.latitud), Number(p.longitud)];
            puntos.push(punto);
            const icono = L.divIcon({
                className: '',
                html: '<div class="marcador-parada">' + p.orden + '</div>',
                iconSize: [28, 28],
                iconAnchor: [14, 14]
            });
            L.marker(punto, {icon: icono})
                .bindPopup('<strong>' + p.orden + '. ' + p.nombre + '</strong>' +
                    (p.tiempo ? '<br>' + p.tiempo + ' min' : ''))
                .addTo(capa);
        });
        L.polyline(puntos, {color: '#0d6efd', weight: 3, dashArray: '8 8'}).addTo(capa);
        mapa.fitBounds(puntos, {padding: [40, 40], maxZoom: 16});
    };
});
