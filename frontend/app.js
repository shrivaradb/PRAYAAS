document.addEventListener('DOMContentLoaded', () => {
    // Initialize Leaflet map, center on India
    const map = L.map('map').setView([22.0, 79.0], 5);

    // Esri World Imagery
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 18
    }).addTo(map);

    console.log("P.R.A.Y.A.A.S Frontend Initialized");

    // Fetch India States GeoJSON
    // Using a reliable open source GeoJSON for Indian States
    const geojsonUrl = 'https://raw.githubusercontent.com/geohacker/india/master/state/india_telengana.geojson';

    fetch(geojsonUrl)
        .then(response => response.json())
        .then(data => {
            L.geoJSON(data, {
                style: function(feature) {
                    const stateName = feature.properties.NAME_1 || feature.properties.st_nm;
                    // Highlight Assam and Kerala
                    if (stateName === 'Assam' || stateName === 'Kerala') {
                        return {
                            color: '#ef4444', // Red border for high risk states
                            weight: 2,
                            fillColor: '#ef4444',
                            fillOpacity: 0.3
                        };
                    }
                    return {
                        color: '#3b82f6',
                        weight: 1,
                        fillColor: '#3b82f6',
                        fillOpacity: 0.05
                    };
                },
                onEachFeature: function(feature, layer) {
                    const stateName = feature.properties.NAME_1 || feature.properties.st_nm;
                    layer.bindPopup(`<b>${stateName}</b>`);
                }
            }).addTo(map);
        })
        .catch(err => console.error("Error loading GeoJSON: ", err));

    const runBtn = document.getElementById('run-inference-btn');
    const rescueBtn = document.getElementById('generate-rescue-btn');

    runBtn.addEventListener('click', () => {
        runBtn.textContent = 'Running Inference...';
        runBtn.style.opacity = '0.7';
        
        setTimeout(() => {
            runBtn.textContent = 'Run AI Inference';
            runBtn.style.opacity = '1';
            
            // Zoom into Assam as an example
            map.flyTo([26.2006, 92.9376], 7, {
                animate: true,
                duration: 1.5
            });
            
        }, 1500);
    });

    rescueBtn.addEventListener('click', () => {
        alert("Rescue Plan Generation: This connects to the Multi-Modal Routing AI.");
    });
});
