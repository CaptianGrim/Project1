/* ═══════════════════════════════════════════════════
   NOVA CITY — CITY EXPLORER JAVASCRIPT
   City selection, tab switching, data rendering,
   GSAP animations, AQI gauge
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        if (!window.CITY_DATA) return
        initCityGrid()
        initCardSpotlights()
    }

    let currentCity = null

    /* ════════════════════════════════════════════════
       CITY GRID
       ════════════════════════════════════════════════ */
    function initCityGrid() {
        const cards = document.querySelectorAll('.city-card')
        cards.forEach(card => {
            // Health arc animation
            const arc = card.querySelector('.health-arc')
            if (arc) {
                const score = parseInt(card.dataset.health || 0)
                const circumference = 2 * Math.PI * 18
                const offset = circumference - (score / 100) * circumference
                arc.style.strokeDasharray = circumference
                arc.style.strokeDashoffset = circumference
                setTimeout(() => { arc.style.strokeDashoffset = offset }, 300)
            }

            // Click handler
            card.addEventListener('click', () => {
                const cityKey = card.dataset.city
                if (cityKey && window.CITY_DATA[cityKey]) {
                    showCityDetail(cityKey)
                }
            })
        })

        // Staggered entrance
        gsap.from('.city-card', {
            y: 40, opacity: 0,
            stagger: 0.08,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.2
        })
    }

    /* ════════════════════════════════════════════════
       CARD SPOTLIGHT
       ════════════════════════════════════════════════ */
    function initCardSpotlights() {
        document.querySelectorAll('.city-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect()
                card.style.setProperty('--mx', (e.clientX - rect.left) + 'px')
                card.style.setProperty('--my', (e.clientY - rect.top) + 'px')
            })
        })
    }

    /* ════════════════════════════════════════════════
       SHOW CITY DETAIL
       ════════════════════════════════════════════════ */
    function showCityDetail(cityKey) {
        currentCity = cityKey
        const city = window.CITY_DATA[cityKey]
        const selector = document.getElementById('city-selector')
        const detail = document.getElementById('city-detail')

        // Update header
        document.getElementById('detail-city-name').textContent = city.name
        document.getElementById('detail-city-meta').textContent = `${city.state} · ${city.population} · ${city.area}`
        document.getElementById('detail-health-score').textContent = `Health: ${city.healthScore}/100`

        // Color the health dot
        const dot = document.querySelector('.detail-health-dot')
        if (dot) {
            if (city.healthScore >= 80) { dot.style.background = 'var(--green)'; dot.style.boxShadow = '0 0 8px var(--green)' }
            else if (city.healthScore >= 60) { dot.style.background = 'var(--amber)'; dot.style.boxShadow = '0 0 8px var(--amber)' }
            else { dot.style.background = 'var(--red)'; dot.style.boxShadow = '0 0 8px var(--red)' }
        }

        // Hide selector, show detail
        selector.style.display = 'none'
        detail.classList.add('active')

        // Default to hospitals tab
        switchTab('hospitals')

        // Scroll to top
        window.scrollTo(0, 0)
    }

    /* ════════════════════════════════════════════════
       HIDE CITY DETAIL
       ════════════════════════════════════════════════ */
    window.hideCityDetail = function () {
        const selector = document.getElementById('city-selector')
        const detail = document.getElementById('city-detail')

        detail.classList.remove('active')
        selector.style.display = 'block'
        currentCity = null

        // Re-animate cards
        gsap.from('.city-card', {
            y: 20, opacity: 0,
            stagger: 0.05,
            duration: 0.6,
            ease: 'power3.out'
        })

        window.scrollTo(0, 0)
    }

    /* ════════════════════════════════════════════════
       TAB SWITCHING
       ════════════════════════════════════════════════ */
    window.switchTab = function (tabId) {
        if (!currentCity) return
        const city = window.CITY_DATA[currentCity]

        // Update tab buttons
        document.querySelectorAll('.detail-tab').forEach(t => t.classList.remove('active'))
        const activeTabBtn = document.querySelector(`.detail-tab[data-tab="${tabId}"]`)
        if (activeTabBtn) activeTabBtn.classList.add('active')

        // Update panels
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'))
        const panel = document.getElementById('panel-' + tabId)
        if (panel) panel.classList.add('active')

        // Render content
        switch (tabId) {
            case 'hospitals': renderHospitals(city); break
            case 'waste': renderWaste(city); break
            case 'air': renderAir(city); break
            case 'transport': renderTransport(city); break
            case 'emergency': renderEmergency(city); break
        }
    }

    /* ════════════════════════════════════════════════
       RENDER HOSPITALS
       ════════════════════════════════════════════════ */
    function renderHospitals(city) {
        const container = document.getElementById('hospitals-grid')
        container.innerHTML = ''

        const countEl = document.getElementById('hospitals-count')
        if (countEl) countEl.textContent = city.hospitals.length + ' Hospitals'

        city.hospitals.forEach(h => {
            const stars = buildStars(h.rating)
            const card = document.createElement('div')
            card.className = 'data-card'
            card.innerHTML = `
        <div class="data-card-header">
          <div class="data-card-title">${h.name}</div>
          <span class="data-card-badge ${h.type.toLowerCase() === 'government' ? 'govt' : 'private'}">${h.type}</span>
        </div>
        <div class="data-card-row">
          <span class="data-card-row-label">Speciality</span>
          <span class="data-card-row-value">${h.speciality}</span>
        </div>
        <div class="data-card-row">
          <span class="data-card-row-label">Beds</span>
          <span class="data-card-row-value">${h.beds.toLocaleString()}</span>
        </div>
        <div class="data-card-row">
          <span class="data-card-row-label">Emergency</span>
          <span class="data-card-row-value" style="color: ${h.emergency ? 'var(--green)' : 'var(--red)'}">${h.emergency ? '✓ Available' : '✗ No'}</span>
        </div>
        <div class="data-card-row">
          <span class="data-card-row-label">Contact</span>
          <span class="data-card-row-value">${h.contact}</span>
        </div>
        <div class="data-card-rating">${stars}</div>
      `
            container.appendChild(card)
        })

        gsap.from(container.children, {
            y: 20, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out'
        })
    }

    function buildStars(rating) {
        let html = ''
        const full = Math.floor(rating)
        for (let i = 1; i <= 5; i++) {
            html += `<svg class="data-card-star ${i > full ? 'empty' : ''}" viewBox="0 0 20 20" fill="currentColor"><polygon points="10,1.5 12.5,7.5 19,8 14,12.5 15.5,19 10,15.5 4.5,19 6,12.5 1,8 7.5,7.5"/></svg>`
        }
        return html
    }

    /* ════════════════════════════════════════════════
       RENDER WASTE
       ════════════════════════════════════════════════ */
    function renderWaste(city) {
        const w = city.waste
        const container = document.getElementById('waste-stats')
        container.innerHTML = ''

        const stats = [
            { label: 'Daily Generation', value: w.dailyGeneration, fill: 0, color: '' },
            { label: 'Recycling Rate', value: w.recyclingRate + '%', fill: w.recyclingRate, color: 'green' },
            { label: 'Segregation', value: w.segregationRate + '%', fill: w.segregationRate, color: 'purple' },
            { label: 'Landfill Capacity Used', value: w.landfillCapacity + '%', fill: w.landfillCapacity, color: w.landfillCapacity > 70 ? 'red' : 'amber' },
            { label: 'Active Bins', value: w.activeBins.toLocaleString(), fill: 0, color: '' },
            { label: 'Composting Centers', value: w.compostingCenters, fill: 0, color: '' },
            { label: 'Collection Hours', value: w.collectionSchedule, fill: 0, color: '' },
            { label: 'Waste-to-Energy', value: w.wasteToEnergy, fill: 0, color: '' }
        ]

        stats.forEach(s => {
            const item = document.createElement('div')
            item.className = 'stat-bar-item'
            item.innerHTML = `
        <div class="stat-bar-header">
          <span class="stat-bar-label">${s.label}</span>
          <span class="stat-bar-value">${s.value}</span>
        </div>
        ${s.fill > 0 ? `<div class="stat-bar-track"><div class="stat-bar-fill ${s.color}" data-width="${s.fill}"></div></div>` : ''}
      `
            container.appendChild(item)
        })

        // Animate bars
        setTimeout(() => {
            container.querySelectorAll('.stat-bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width + '%'
            })
        }, 100)

        gsap.from(container.children, {
            y: 16, opacity: 0, stagger: 0.05, duration: 0.5, ease: 'power3.out'
        })
    }

    /* ════════════════════════════════════════════════
       RENDER AIR QUALITY
       ════════════════════════════════════════════════ */
    function renderAir(city) {
        const aq = city.airQuality

        // AQI value & status
        document.getElementById('aqi-value').textContent = aq.aqi
        const statusEl = document.getElementById('aqi-status')
        statusEl.textContent = aq.status
        statusEl.className = 'aqi-status'

        if (aq.aqi <= 50) statusEl.classList.add('good')
        else if (aq.aqi <= 100) statusEl.classList.add('moderate')
        else if (aq.aqi <= 200) statusEl.classList.add('unhealthy')
        else statusEl.classList.add('very-unhealthy')

        // Draw AQI gauge
        drawAqiGauge(aq.aqi)

        // Pollutant bars
        const pollutantContainer = document.getElementById('pollutant-stats')
        pollutantContainer.innerHTML = ''

        const pollutants = [
            { label: 'PM 2.5', value: aq.pm25, unit: 'µg/m³', max: 250, color: aq.pm25 > 60 ? 'red' : aq.pm25 > 30 ? 'amber' : 'green' },
            { label: 'PM 10', value: aq.pm10, unit: 'µg/m³', max: 430, color: aq.pm10 > 150 ? 'red' : aq.pm10 > 80 ? 'amber' : 'green' },
            { label: 'NO₂', value: aq.no2, unit: 'ppb', max: 100, color: aq.no2 > 40 ? 'amber' : 'green' },
            { label: 'O₃', value: aq.o3, unit: 'ppb', max: 70, color: aq.o3 > 35 ? 'amber' : 'green' },
            { label: 'SO₂', value: aq.so2, unit: 'ppb', max: 75, color: aq.so2 > 20 ? 'amber' : 'green' },
            { label: 'CO', value: aq.co, unit: 'ppm', max: 4, color: aq.co > 2 ? 'amber' : 'green' }
        ]

        pollutants.forEach(p => {
            const pct = Math.min((p.value / p.max) * 100, 100)
            const item = document.createElement('div')
            item.className = 'stat-bar-item'
            item.innerHTML = `
        <div class="stat-bar-header">
          <span class="stat-bar-label">${p.label}</span>
          <span class="stat-bar-value">${p.value} ${p.unit}</span>
        </div>
        <div class="stat-bar-track"><div class="stat-bar-fill ${p.color}" data-width="${pct}"></div></div>
      `
            pollutantContainer.appendChild(item)
        })

        setTimeout(() => {
            pollutantContainer.querySelectorAll('.stat-bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width + '%'
            })
        }, 200)
    }

    /* ════════════════════════════════════════════════
       AQI GAUGE — Canvas
       ════════════════════════════════════════════════ */
    function drawAqiGauge(aqi) {
        const canvas = document.getElementById('aqi-gauge')
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const dpr = window.devicePixelRatio || 1
        canvas.width = 220 * dpr
        canvas.height = 140 * dpr
        ctx.scale(dpr, dpr)

        const cx = 110, cy = 120, r = 90
        const startAngle = Math.PI
        const endAngle = 2 * Math.PI

        // Background arc
        ctx.beginPath()
        ctx.arc(cx, cy, r, startAngle, endAngle)
        ctx.lineWidth = 10
        ctx.strokeStyle = 'rgba(255,255,255,0.06)'
        ctx.lineCap = 'round'
        ctx.stroke()

        // Value arc
        const pct = Math.min(aqi / 500, 1)
        const valueAngle = startAngle + pct * Math.PI

        const gradient = ctx.createLinearGradient(20, cy, 200, cy)
        gradient.addColorStop(0, '#00a856')
        gradient.addColorStop(0.3, '#e09400')
        gradient.addColorStop(0.6, '#d00035')
        gradient.addColorStop(1, '#5a28b8')

        ctx.beginPath()
        ctx.arc(cx, cy, r, startAngle, valueAngle)
        ctx.lineWidth = 10
        ctx.strokeStyle = gradient
        ctx.lineCap = 'round'
        ctx.stroke()

        // Glow
        ctx.beginPath()
        ctx.arc(cx, cy, r, startAngle, valueAngle)
        ctx.lineWidth = 14
        ctx.strokeStyle = gradient
        ctx.globalAlpha = 0.15
        ctx.filter = 'blur(6px)'
        ctx.stroke()
        ctx.globalAlpha = 1
        ctx.filter = 'none'

        // Scale markers
        const labels = [0, 50, 100, 150, 200, 300, 500]
        labels.forEach(val => {
            const angle = startAngle + (val / 500) * Math.PI
            const mx = cx + Math.cos(angle) * (r + 16)
            const my = cy + Math.sin(angle) * (r + 16)
            ctx.fillStyle = 'rgba(255,255,255,0.3)'
            ctx.font = '9px Space Grotesk'
            ctx.textAlign = 'center'
            ctx.fillText(val, mx, my)
        })
    }

    /* ════════════════════════════════════════════════
       RENDER TRANSPORTATION
       ════════════════════════════════════════════════ */
    function renderTransport(city) {
        const t = city.transportation
        const heroGrid = document.getElementById('transport-hero')
        heroGrid.innerHTML = ''

        const heroStats = [
            { icon: '🚇', value: t.metroLines, label: 'Metro Lines' },
            { icon: '🚌', value: t.busRoutes.toLocaleString(), label: 'Bus Routes' },
            { icon: '👥', value: t.dailyRidership, label: 'Daily Ridership' },
            { icon: '⏱', value: t.avgCommute, label: 'Avg Commute' }
        ]

        heroStats.forEach(s => {
            const card = document.createElement('div')
            card.className = 'transport-stat'
            card.innerHTML = `
        <div class="transport-stat-icon">${s.icon}</div>
        <div class="transport-stat-value">${s.value}</div>
        <div class="transport-stat-label">${s.label}</div>
      `
            heroGrid.appendChild(card)
        })

        // More stats
        const detailGrid = document.getElementById('transport-details')
        detailGrid.innerHTML = ''

        const details = [
            { label: 'Metro Stations', value: t.metroStations },
            { label: 'Auto Rickshaws', value: t.autoRickshaws.toLocaleString() },
            { label: 'Taxi Fleet', value: t.taxiFleet.toLocaleString() },
            { label: 'Traffic Congestion Index', value: t.trafficIndex + '/100', fill: t.trafficIndex, color: t.trafficIndex > 70 ? 'red' : t.trafficIndex > 50 ? 'amber' : 'green' },
            { label: 'Local Trains', value: t.localTrains, fill: 0 }
        ]

        details.forEach(d => {
            const item = document.createElement('div')
            item.className = 'stat-bar-item'
            item.innerHTML = `
        <div class="stat-bar-header">
          <span class="stat-bar-label">${d.label}</span>
          <span class="stat-bar-value">${d.value}</span>
        </div>
        ${d.fill > 0 ? `<div class="stat-bar-track"><div class="stat-bar-fill ${d.color}" data-width="${d.fill}"></div></div>` : ''}
      `
            detailGrid.appendChild(item)
        })

        setTimeout(() => {
            detailGrid.querySelectorAll('.stat-bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width + '%'
            })
        }, 200)

        gsap.from(heroGrid.children, {
            y: 20, opacity: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out'
        })
        gsap.from(detailGrid.children, {
            y: 16, opacity: 0, stagger: 0.05, duration: 0.5, delay: 0.3, ease: 'power3.out'
        })
    }

    /* ════════════════════════════════════════════════
       RENDER EMERGENCY
       ════════════════════════════════════════════════ */
    function renderEmergency(city) {
        const e = city.emergency

        // Emergency numbers
        const numberGrid = document.getElementById('emergency-numbers')
        numberGrid.innerHTML = ''

        const numbers = [
            { number: e.emergencyNumber, label: 'Universal Emergency' },
            { number: e.policeHelpline, label: 'Police Helpline' },
            { number: e.fireHelpline, label: 'Fire Helpline' },
            { number: e.ambulanceHelpline, label: 'Ambulance' }
        ]

        // Only show 3 in hero (first 3 unique)
        const uniqueNums = []
        const seen = new Set()
        numbers.forEach(n => {
            if (!seen.has(n.number)) { seen.add(n.number); uniqueNums.push(n) }
        })
        uniqueNums.slice(0, 3).forEach(n => {
            const card = document.createElement('div')
            card.className = 'emergency-number-card'
            card.innerHTML = `
        <div class="emergency-number">${n.number}</div>
        <div class="emergency-label">${n.label}</div>
      `
            numberGrid.appendChild(card)
        })

        // Detail stats
        const detailGrid = document.getElementById('emergency-details')
        detailGrid.innerHTML = ''

        const stats = [
            { label: 'Police Stations', value: e.policeStations },
            { label: 'Fire Stations', value: e.fireStations },
            { label: 'Ambulance Fleet', value: e.ambulanceFleet },
            { label: 'Avg Response Time', value: e.avgResponseTime },
            { label: 'Disaster Centers', value: e.disasterCenters },
            { label: 'Coast Guard', value: e.coastGuard ? '✓ Active' : '✗ N/A' }
        ]

        stats.forEach(s => {
            const item = document.createElement('div')
            item.className = 'stat-bar-item'
            item.innerHTML = `
        <div class="stat-bar-header">
          <span class="stat-bar-label">${s.label}</span>
          <span class="stat-bar-value">${s.value}</span>
        </div>
      `
            detailGrid.appendChild(item)
        })

        gsap.from(numberGrid.children, {
            scale: 0.9, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out'
        })
        gsap.from(detailGrid.children, {
            y: 16, opacity: 0, stagger: 0.05, duration: 0.5, delay: 0.3, ease: 'power3.out'
        })
    }
})()
