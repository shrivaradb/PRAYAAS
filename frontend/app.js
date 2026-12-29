document.addEventListener('DOMContentLoaded', () => {
    // Initialize Leaflet map centered on India
    const map = L.map('map').setView([22.0, 79.0], 5);

    // Esri World Imagery satellite basemap
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 18
    }).addTo(map);

    // Dedicated layer groups matching each map legend category
    const layers = {
        flood: L.layerGroup().addTo(map),
        population: L.layerGroup().addTo(map),
        priority: L.layerGroup().addTo(map),
        routes: L.layerGroup().addTo(map),
        shelters: L.layerGroup().addTo(map),
        teams: L.layerGroup().addTo(map)
    };

    // Scenario configurations for focus states (illustrative prototype coordinates)
    const STATE_SCENARIOS = {
        assam: {
            label: 'Assam',
            center: [26.25, 92.85],
            zoom: 7,
            baseAreaKm2: 1450,
            basePop: 185000,
            floodZones: [
                { name: 'Kamrup Metro / Guwahati Floodplain', coords: [26.18, 91.73], radius: 26000 },
                { name: 'Morigaon – Nagaon River Basin', coords: [26.28, 92.42], radius: 31000 },
                { name: 'Kaziranga / Golaghat Lowlands', coords: [26.62, 93.36], radius: 28000 },
                { name: 'Jorhat – Majuli Island Belt', coords: [26.89, 94.16], radius: 24000 },
                { name: 'Dibrugarh Upper Brahmaputra Bank', coords: [27.47, 94.91], radius: 22000 }
            ],
            populationZones: [
                { name: 'Guwahati Urban Cluster', coords: [26.14, 91.74], radius: 14000, share: 0.34 },
                { name: 'Nagaon District Belt', coords: [26.35, 92.68], radius: 17000, share: 0.27 },
                { name: 'Majuli Riverine Settlements', coords: [26.95, 94.16], radius: 15000, share: 0.21 },
                { name: 'Dibrugarh Ward Cluster', coords: [27.48, 94.90], radius: 12000, share: 0.18 }
            ],
            priorityZones: [
                { name: 'Priority Zone A — Morigaon Lowland', coords: [26.26, 92.34], radius: 11000 },
                { name: 'Priority Zone B — Kaziranga Corridor', coords: [26.60, 93.32], radius: 10500 },
                { name: 'Priority Zone C — Majuli South Ferry', coords: [26.85, 94.10], radius: 9500 },
                { name: 'Priority Zone D — Kamrup West', coords: [26.16, 91.58], radius: 9000 }
            ],
            shelters: [
                { name: 'Dispur Elevated Relief Camp', coords: [25.95, 91.85], capacity: 12000 },
                { name: 'Tezpur Highland Shelter', coords: [26.65, 92.79], capacity: 9500 },
                { name: 'Jorhat Engineering College Shelter', coords: [26.74, 94.25], capacity: 8000 }
            ],
            rescueTeams: [
                { name: 'NDRF Unit AS-01 (Guwahati)', coords: [26.08, 91.62], boats: 14 },
                { name: 'SDRF Unit AS-04 (Tezpur)', coords: [26.62, 92.85], boats: 10 },
                { name: 'NDRF Unit AS-07 (Dibrugarh)', coords: [27.39, 94.98], boats: 12 }
            ],
            routes: [
                { from: 'Guwahati Floodplain', path: [[26.18, 91.73], [26.06, 91.80], [25.95, 91.85]] },
                { from: 'Morigaon – Nagaon', path: [[26.28, 92.42], [26.47, 92.60], [26.65, 92.79]] },
                { from: 'Kaziranga Lowlands', path: [[26.62, 93.36], [26.67, 93.08], [26.65, 92.79]] },
                { from: 'Majuli Island Belt', path: [[26.89, 94.16], [26.80, 94.21], [26.74, 94.25]] }
            ]
        },
        kerala: {
            label: 'Kerala',
            center: [10.15, 76.40],
            zoom: 8,
            baseAreaKm2: 680,
            basePop: 120000,
            floodZones: [
                { name: 'Ernakulam – Periyar River Belt', coords: [10.10, 76.35], radius: 15000 },
                { name: 'Kuttanad / Alappuzha Backwaters', coords: [9.44, 76.42], radius: 17000 },
                { name: 'Pathanamthitta – Pamba Basin', coords: [9.27, 76.78], radius: 13500 },
                { name: 'Thrissur Kole Wetlands', coords: [10.50, 76.19], radius: 13000 }
            ],
            populationZones: [
                { name: 'Aluva – Kochi Urban Belt', coords: [10.07, 76.34], radius: 9000, share: 0.38 },
                { name: 'Alappuzha Lowland Cluster', coords: [9.49, 76.35], radius: 10000, share: 0.30 },
                { name: 'Chengannur – Pamba Settlements', coords: [9.31, 76.62], radius: 8000, share: 0.18 },
                { name: 'Thrissur West Settlements', coords: [10.52, 76.18], radius: 7500, share: 0.14 }
            ],
            priorityZones: [
                { name: 'Priority Zone A — Kuttanad Basin', coords: [9.42, 76.44], radius: 6500 },
                { name: 'Priority Zone B — Aluva Riverbank', coords: [10.11, 76.35], radius: 6000 },
                { name: 'Priority Zone C — Chengannur Crossing', coords: [9.31, 76.61], radius: 5800 },
                { name: 'Priority Zone D — Chalakudy Belt', coords: [10.30, 76.33], radius: 5200 }
            ],
            shelters: [
                { name: 'Kalamassery High-Ground Shelter', coords: [10.05, 76.48], capacity: 9000 },
                { name: 'Kottayam Ridge Relief Camp', coords: [9.59, 76.65], capacity: 7500 },
                { name: 'Thrissur Municipal Relief Hub', coords: [10.56, 76.30], capacity: 6800 }
            ],
            rescueTeams: [
                { name: 'NDRF Unit KL-02 (Ernakulam)', coords: [10.00, 76.42], boats: 11 },
                { name: 'SDRF Unit KL-05 (Kottayam)', coords: [9.56, 76.55], boats: 9 },
                { name: 'NDRF Unit KL-08 (Thrissur)', coords: [10.52, 76.26], boats: 8 }
            ],
            routes: [
                { from: 'Aluva – Periyar Belt', path: [[10.10, 76.35], [10.08, 76.42], [10.05, 76.48]] },
                { from: 'Kuttanad Backwaters', path: [[9.44, 76.42], [9.51, 76.53], [9.59, 76.65]] },
                { from: 'Pamba Basin', path: [[9.27, 76.78], [9.44, 76.72], [9.59, 76.65]] },
                { from: 'Thrissur Kole Wetlands', path: [[10.50, 76.19], [10.53, 76.25], [10.56, 76.30]] }
            ]
        }
    };

    // UI references matching frontend/index.html
    const stateSelect = document.getElementById('state-select');
    const rainSlider = document.getElementById('rain-slider');
    const rainValue = document.getElementById('rain-value');
    const simulateBtn = document.getElementById('simulate-btn');

    const statsPanel = document.getElementById('stats-panel');
    const statRisk = document.getElementById('stat-risk');
    const statArea = document.getElementById('stat-area');
    const statPop = document.getElementById('stat-pop');
    const statZones = document.getElementById('stat-zones');

    const phaseButtonsContainer = document.getElementById('phase-buttons');
    const btnPredict = document.getElementById('btn-predict');
    const btnImpact = document.getElementById('btn-impact');
    const btnPriority = document.getElementById('btn-priority');
    const btnRoute = document.getElementById('btn-route');

    const logPanel = document.getElementById('log-panel');
    const eventLog = document.getElementById('event-log');

    let currentStateKey = stateSelect ? stateSelect.value : 'assam';
    let currentRainfall = rainSlider ? Number(rainSlider.value) : 200;
    let currentStats = null;

    // Load India States GeoJSON overlay
    const geojsonUrl = 'https://raw.githubusercontent.com/geohacker/india/master/state/india_telengana.geojson';
    fetch(geojsonUrl)
        .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.json();
        })
        .then(data => {
            L.geoJSON(data, {
                style: feature => {
                    const stateName = feature.properties.NAME_1 || feature.properties.st_nm;
                    if (stateName === 'Assam' || stateName === 'Kerala') {
                        return {
                            color: '#ef4444',
                            weight: 2,
                            fillColor: '#ef4444',
                            fillOpacity: 0.25
                        };
                    }
                    return {
                        color: '#3b82f6',
                        weight: 1,
                        fillColor: '#3b82f6',
                        fillOpacity: 0.05
                    };
                },
                onEachFeature: (feature, layer) => {
                    const stateName = feature.properties.NAME_1 || feature.properties.st_nm;
                    layer.bindPopup(`<b>${stateName}</b>`);
                }
            }).addTo(map);
        })
        .catch(err => console.error('Error loading India GeoJSON:', err));

    // Helpers
    function clearSimulationLayers() {
        Object.values(layers).forEach(group => group.clearLayers());
    }

    function addLogEntry(message) {
        if (!eventLog) return;
        const now = new Date();
        const time = now.toTimeString().slice(0, 8);
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.innerHTML = `<span class="log-time">[${time}]</span> ${message}`;
        eventLog.prepend(entry);
    }

    function computeSimulatedMetrics(stateKey, rainfallMm) {
        const scenario = STATE_SCENARIOS[stateKey];
        const factor = rainfallMm / 200; // 0.25 to 1.75
        const floodAreaKm2 = Math.round(scenario.baseAreaKm2 * (0.45 + 0.55 * factor));
        const affectedPop = Math.round(scenario.basePop * (0.40 + 0.65 * factor));

        let riskLabel = 'LOW';
        let riskClass = 'risk-low';
        let priorityCount = 2;

        if (rainfallMm >= 250) {
            riskLabel = 'HIGH';
            riskClass = 'risk-high';
            priorityCount = scenario.priorityZones.length;
        } else if (rainfallMm >= 140) {
            riskLabel = 'MEDIUM';
            riskClass = 'risk-medium';
            priorityCount = Math.min(3, scenario.priorityZones.length);
        }

        return { factor, floodAreaKm2, affectedPop, riskLabel, riskClass, priorityCount };
    }

    function markPhaseButton(btn, label, status) {
        if (!btn) return;
        btn.classList.remove('active-phase', 'completed-phase');
        if (status === 'completed') {
            btn.classList.add('completed-phase');
            btn.textContent = `✓ ${label}`;
            btn.disabled = true;
        } else if (status === 'active') {
            btn.classList.add('active-phase');
            btn.textContent = label;
            btn.disabled = false;
        } else {
            btn.textContent = label;
            btn.disabled = false;
        }
    }

    function resetPhaseButtons() {
        markPhaseButton(btnPredict, '1. Predict Flood', 'completed');
        markPhaseButton(btnImpact, '2. Impact Analysis', 'active');
        markPhaseButton(btnPriority, '3. Prioritize Zones', 'pending');
        markPhaseButton(btnRoute, '4. Rescue Routes', 'pending');
    }

    // Phase 1: Render Predicted Flood Zones
    function renderFloodZones(scenario, factor) {
        layers.flood.clearLayers();
        scenario.floodZones.forEach(zone => {
            L.circle(zone.coords, {
                color: '#2563eb',
                weight: 2,
                fillColor: '#2563eb',
                fillOpacity: 0.35,
                radius: Math.round(zone.radius * (0.65 + 0.35 * factor))
            })
            .bindPopup(`<b>Predicted Flood Zone</b><br>${zone.name}<br><small>Simulated prototype overlay</small>`)
            .addTo(layers.flood);
        });
    }

    // Phase 2: Render Affected Population Impact Zones
    function renderImpactZones(scenario, stats) {
        layers.population.clearLayers();
        scenario.populationZones.forEach(zone => {
            const estPop = Math.round(stats.affectedPop * zone.share);
            L.circle(zone.coords, {
                color: '#ef4444',
                weight: 2,
                fillColor: '#ef4444',
                fillOpacity: 0.32,
                radius: Math.round(zone.radius * (0.7 + 0.3 * stats.factor))
            })
            .bindPopup(`<b>Affected Population (Est.)</b><br>${zone.name}<br>~${estPop.toLocaleString()} people<br><small>Simulated estimate</small>`)
            .addTo(layers.population);
        });
    }

    // Phase 3: Render Priority Response Zones
    function renderPriorityZones(scenario, priorityCount) {
        layers.priority.clearLayers();
        scenario.priorityZones.slice(0, priorityCount).forEach(zone => {
            L.circle(zone.coords, {
                color: '#f59e0b',
                weight: 2.5,
                dashArray: '6, 4',
                fillColor: '#f59e0b',
                fillOpacity: 0.42,
                radius: zone.radius
            })
            .bindPopup(`<b>Priority Response Zone</b><br>${zone.name}<br><small>High-urgency deployment area</small>`)
            .addTo(layers.priority);
        });
    }

    // Phase 4: Render Evacuation Routes, Safe Shelters & Rescue Teams
    function renderRescuePlan(scenario) {
        layers.routes.clearLayers();
        layers.shelters.clearLayers();
        layers.teams.clearLayers();

        scenario.routes.forEach(route => {
            L.polyline(route.path, {
                color: '#10b981',
                weight: 3.5,
                dashArray: '8, 6',
                opacity: 0.95
            })
            .bindPopup(`<b>Evacuation Route</b><br>From: ${route.from}<br><small>Simulated corridor to elevated shelter</small>`)
            .addTo(layers.routes);
        });

        scenario.shelters.forEach(shelter => {
            L.circleMarker(shelter.coords, {
                radius: 8,
                color: '#047857',
                weight: 2,
                fillColor: '#10b981',
                fillOpacity: 0.9
            })
            .bindPopup(`<b>Safe Zone / Shelter</b><br>${shelter.name}<br>Capacity: ${shelter.capacity.toLocaleString()}`)
            .addTo(layers.shelters);
        });

        scenario.rescueTeams.forEach(team => {
            L.circleMarker(team.coords, {
                radius: 8,
                color: '#5b21b6',
                weight: 2,
                fillColor: '#8b5cf6',
                fillOpacity: 0.95
            })
            .bindPopup(`<b>Rescue Team</b><br>${team.name}<br>Available boats: ${team.boats}`)
            .addTo(layers.teams);
        });
    }

    // Control event listeners
    if (rainSlider) {
        const updateRainLabel = () => {
            currentRainfall = Number(rainSlider.value);
            if (rainValue) {
                rainValue.textContent = `${currentRainfall} mm/day`;
            }
        };
        updateRainLabel();
        rainSlider.addEventListener('input', updateRainLabel);
    }

    if (stateSelect) {
        stateSelect.addEventListener('change', () => {
            currentStateKey = stateSelect.value;
            const scenario = STATE_SCENARIOS[currentStateKey];
            if (scenario) {
                map.flyTo(scenario.center, scenario.zoom, { animate: true, duration: 1.2 });
            }
        });
    }

    if (simulateBtn) {
        simulateBtn.addEventListener('click', () => {
            currentStateKey = stateSelect ? stateSelect.value : 'assam';
            currentRainfall = rainSlider ? Number(rainSlider.value) : 200;
            const scenario = STATE_SCENARIOS[currentStateKey];
            if (!scenario) return;

            simulateBtn.disabled = true;
            simulateBtn.textContent = 'Running Simulation...';

            setTimeout(() => {
                clearSimulationLayers();
                eventLog.innerHTML = '';

                currentStats = computeSimulatedMetrics(currentStateKey, currentRainfall);

                // Update live stats panel
                statRisk.textContent = currentStats.riskLabel;
                statRisk.className = currentStats.riskClass;
                statArea.textContent = `${currentStats.floodAreaKm2.toLocaleString()} km²`;
                statPop.textContent = currentStats.affectedPop.toLocaleString();
                statZones.textContent = `${currentStats.priorityCount}`;

                statsPanel.classList.remove('hidden');
                phaseButtonsContainer.classList.remove('hidden');
                logPanel.classList.remove('hidden');

                resetPhaseButtons();
                renderFloodZones(scenario, currentStats.factor);

                map.flyTo(scenario.center, scenario.zoom, { animate: true, duration: 1.2 });

                addLogEntry(`Phase 1 complete — ${scenario.floodZones.length} predicted flood zones rendered (demo simulation).`);
                addLogEntry(`Started simulation for <b>${scenario.label}</b> at <b>${currentRainfall} mm/day</b> rainfall.`);

                simulateBtn.disabled = false;
                simulateBtn.textContent = '⚡ Simulate Flood Event';
            }, 350);
        });
    }

    if (btnImpact) {
        btnImpact.addEventListener('click', () => {
            const scenario = STATE_SCENARIOS[currentStateKey];
            if (!scenario || !currentStats) return;
            renderImpactZones(scenario, currentStats);
            markPhaseButton(btnImpact, '2. Impact Analysis', 'completed');
            markPhaseButton(btnPriority, '3. Prioritize Zones', 'active');
            addLogEntry(`Phase 2 complete — Estimated ${currentStats.affectedPop.toLocaleString()} people across ${scenario.populationZones.length} clusters.`);
        });
    }

    if (btnPriority) {
        btnPriority.addEventListener('click', () => {
            const scenario = STATE_SCENARIOS[currentStateKey];
            if (!scenario || !currentStats) return;
            renderPriorityZones(scenario, currentStats.priorityCount);
            markPhaseButton(btnPriority, '3. Prioritize Zones', 'completed');
            markPhaseButton(btnRoute, '4. Rescue Routes', 'active');
            addLogEntry(`Phase 3 complete — Flagged ${currentStats.priorityCount} priority response zone(s) for dispatch.`);
        });
    }

    if (btnRoute) {
        btnRoute.addEventListener('click', () => {
            const scenario = STATE_SCENARIOS[currentStateKey];
            if (!scenario || !currentStats) return;
            renderRescuePlan(scenario);
            markPhaseButton(btnRoute, '4. Rescue Routes', 'completed');
            addLogEntry(`Phase 4 complete — Mapped ${scenario.routes.length} evacuation routes, ${scenario.shelters.length} shelters & ${scenario.rescueTeams.length} rescue teams.`);
        });
    }

    console.log('P.R.A.Y.A.A.S Frontend Initialized');
});
