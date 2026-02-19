/* ═══════════════════════════════════════════════════
   NOVA CITY — PULSE MODULE
   Heartbeat visualization, alert feed, citizen poll
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        initPulseScene()
        initAlertFeed()
        initCitizenPoll()
    }

    /* ════════════════════════════════════════════════
       PULSE SCENE — Canvas heartbeat / waveform
       ════════════════════════════════════════════════ */
    function initPulseScene() {
        const canvas = document.getElementById('pulse-canvas')
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        function resize() {
            canvas.width = canvas.clientWidth * 2
            canvas.height = canvas.clientHeight * 2
        }
        resize()
        window.addEventListener('resize', resize)

        const waves = [
            { amp: 40, freq: 0.8, speed: 2.5, color: '#0097a7', width: 2 },
            { amp: 25, freq: 1.2, speed: 3, color: '#00a856', width: 1.5 },
            { amp: 55, freq: 0.5, speed: 1.8, color: '#5a28b8', width: 1 },
            { amp: 15, freq: 2, speed: 4, color: '#e09400', width: 1 }
        ]

        let time = 0
        let isRendering = true
        document.addEventListener('visibilitychange', () => { isRendering = !document.hidden })

        function heartbeatWave(x, freq, time) {
            // EKG-like waveform
            const phase = (x * freq + time) % (Math.PI * 2)
            if (phase > 2.4 && phase < 2.8) return Math.sin((phase - 2.4) / 0.4 * Math.PI) * 3
            if (phase > 2.8 && phase < 3.0) return -Math.sin((phase - 2.8) / 0.2 * Math.PI) * 1.5
            if (phase > 3.0 && phase < 3.4) return Math.sin((phase - 3.0) / 0.4 * Math.PI) * 5
            if (phase > 3.4 && phase < 3.6) return -Math.sin((phase - 3.4) / 0.2 * Math.PI) * 1.2
            return Math.sin(phase) * 0.15
        }

        function animate() {
            requestAnimationFrame(animate)
            if (!isRendering) return

            const w = canvas.width
            const h = canvas.height
            time += 0.016

            ctx.fillStyle = 'rgba(8,12,24,0.15)'
            ctx.fillRect(0, 0, w, h)

            // Grid
            ctx.strokeStyle = 'rgba(255,255,255,0.02)'
            ctx.lineWidth = 0.5
            for (let y = 0; y < h; y += 40) {
                ctx.beginPath()
                ctx.moveTo(0, y)
                ctx.lineTo(w, y)
                ctx.stroke()
            }
            for (let x = 0; x < w; x += 40) {
                ctx.beginPath()
                ctx.moveTo(x, 0)
                ctx.lineTo(x, h)
                ctx.stroke()
            }

            // Center line
            ctx.strokeStyle = 'rgba(255,255,255,0.04)'
            ctx.beginPath()
            ctx.moveTo(0, h / 2)
            ctx.lineTo(w, h / 2)
            ctx.stroke()

            // Draw waves
            waves.forEach(wave => {
                ctx.beginPath()
                ctx.strokeStyle = wave.color
                ctx.lineWidth = wave.width
                ctx.globalAlpha = 0.6

                for (let x = 0; x < w; x += 2) {
                    const normalizedX = x / w * 10
                    const y = h / 2 + heartbeatWave(normalizedX, wave.freq, time * wave.speed) * wave.amp
                    if (x === 0) ctx.moveTo(x, y)
                    else ctx.lineTo(x, y)
                }
                ctx.stroke()
                ctx.globalAlpha = 1
            })

            // Scanning line
            const scanX = (time * 80) % w
            const grad = ctx.createLinearGradient(scanX - 60, 0, scanX, 0)
            grad.addColorStop(0, 'rgba(0, 151, 167,0)')
            grad.addColorStop(1, 'rgba(0, 151, 167,0.15)')
            ctx.fillStyle = grad
            ctx.fillRect(scanX - 60, 0, 60, h)
        }
        animate()
    }

    /* ════════════════════════════════════════════════
       ALERT FEED — auto-scrolling ticker
       ════════════════════════════════════════════════ */
    function initAlertFeed() {
        const feed = document.querySelector('.feed-track')
        if (!feed) return

        const alerts = [
            { level: 'high', title: 'Water main pressure drop — Zone C3', time: '2 min ago' },
            { level: 'medium', title: 'Traffic signal malfunction — Central & 7th', time: '8 min ago' },
            { level: 'low', title: 'Air quality improved — Industrial District', time: '15 min ago' },
            { level: 'high', title: 'Power grid surge detected — Sector NW-4', time: '22 min ago' },
            { level: 'low', title: 'Smart bin collected — University Drive', time: '28 min ago' },
            { level: 'medium', title: 'Parking lot 3B at 90% capacity', time: '35 min ago' },
            { level: 'low', title: 'Street light repaired — Park Lane', time: '42 min ago' },
            { level: 'medium', title: 'Noise complaint filed — Riverside', time: '51 min ago' },
            { level: 'low', title: 'EV charger back online — Station 14', time: '1h ago' },
            { level: 'high', title: 'Bridge sensor offline — River Road', time: '1h 15m ago' }
        ]

        function renderAlerts() {
            feed.innerHTML = ''
            alerts.forEach(alert => {
                const item = document.createElement('div')
                item.className = 'alert-item'
                item.innerHTML = `
          <div class="alert-dot ${alert.level}"></div>
          <div class="alert-content-text">
            <div class="alert-title">${alert.title}</div>
            <div class="alert-time">${alert.time}</div>
          </div>
        `
                feed.appendChild(item)
            })
        }
        renderAlerts()

        // Add new alerts periodically
        const newAlerts = [
            { level: 'low', title: 'Recycling bin emptied — Market Square' },
            { level: 'medium', title: 'Pedestrian crossing update — School Zone' },
            { level: 'high', title: 'Emergency vehicle routing active — Highway 7' },
            { level: 'low', title: 'Solar panel output optimal — Rooftop Grid A' }
        ]

        let alertIndex = 0
        setInterval(() => {
            const newAlert = {
                ...newAlerts[alertIndex % newAlerts.length],
                time: 'Just now'
            }

            const item = document.createElement('div')
            item.className = 'alert-item'
            item.style.opacity = '0'
            item.style.transform = 'translateX(-20px)'
            item.innerHTML = `
        <div class="alert-dot ${newAlert.level}"></div>
        <div class="alert-content-text">
          <div class="alert-title">${newAlert.title}</div>
          <div class="alert-time">${newAlert.time}</div>
        </div>
      `

            feed.prepend(item)
            gsap.to(item, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' })

            // Remove last if too many
            if (feed.children.length > 10) {
                const last = feed.lastElementChild
                gsap.to(last, { opacity: 0, height: 0, padding: 0, margin: 0, duration: 0.3, onComplete: () => last.remove() })
            }

            alertIndex++
        }, 8000)
    }

    /* ════════════════════════════════════════════════
       CITIZEN POLL — interactive vote cards
       ════════════════════════════════════════════════ */
    function initCitizenPoll() {
        const options = document.querySelectorAll('.poll-option')
        if (!options.length) return

        const votes = [42, 28, 18, 12]
        let hasVoted = false

        options.forEach((opt, i) => {
            opt.addEventListener('click', () => {
                if (hasVoted) return
                hasVoted = true

                // Increment the selected option
                votes[i] += 1
                const total = votes.reduce((a, b) => a + b, 0)

                options.forEach((o, j) => {
                    o.classList.add('voted')
                    const percent = Math.round((votes[j] / total) * 100)
                    const fill = o.querySelector('.poll-bar-fill')
                    const percentEl = o.querySelector('.poll-percent')

                    if (fill) fill.style.width = percent + '%'
                    if (percentEl) percentEl.textContent = percent + '%'

                    if (j === i) {
                        o.style.borderColor = 'rgba(0, 151, 167,0.4)'
                    }
                })
            })
        })
    }
})()
