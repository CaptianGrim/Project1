/* ═══════════════════════════════════════════════════
   NOVA CITY — DASHBOARD JAVASCRIPT
   City Map (Three.js), Charts (Canvas 2D), Counters
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        initCityMap()
        initStatCounters()
        initCharts()
        initSystemStatus()
    }

    /* ════════════════════════════════════════════════
       CITY MAP — Three.js overhead view
       ════════════════════════════════════════════════ */
    function initCityMap() {
        const canvas = document.getElementById('city-map-canvas')
        if (!canvas || typeof THREE === 'undefined') return

        const scene = new THREE.Scene()
        scene.background = new THREE.Color(0xeef0f5)

        const aspect = canvas.clientWidth / canvas.clientHeight
        const d = 8
        const camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 100)
        camera.position.set(0, 15, 3)
        camera.lookAt(0, 0, 0)

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
        renderer.setSize(canvas.clientWidth, canvas.clientHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

        // Lighting
        const ambient = new THREE.AmbientLight(0xb0c0d0, 0.8)
        scene.add(ambient)
        const dirLight = new THREE.DirectionalLight(0x0097a7, 0.4)
        dirLight.position.set(5, 10, 5)
        scene.add(dirLight)

        // Grid streets
        const gridMat = new THREE.LineBasicMaterial({ color: 0x0097a7, transparent: true, opacity: 0.2 })
        for (let i = -6; i <= 6; i += 1.5) {
            // Horizontal
            const hGeo = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(-8, 0, i), new THREE.Vector3(8, 0, i)
            ])
            scene.add(new THREE.Line(hGeo, gridMat))
            // Vertical
            const vGeo = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(i, 0, -8), new THREE.Vector3(i, 0, 8)
            ])
            scene.add(new THREE.Line(vGeo, gridMat))
        }

        // City blocks
        const blockMat = new THREE.MeshStandardMaterial({ color: 0xd8dce5, roughness: 0.9 })
        const zones = [
            { color: 0xdde1ea, x: -3, z: -3 }, { color: 0xd8dce5, x: 0, z: -3 },
            { color: 0xd5d9e2, x: 3, z: -3 }, { color: 0xdde1ea, x: -3, z: 0 },
            { color: 0xd0d4dd, x: 0, z: 0 }, { color: 0xd8dce5, x: 3, z: 0 },
            { color: 0xd5d9e2, x: -3, z: 3 }, { color: 0xd8dce5, x: 0, z: 3 },
            { color: 0xdde1ea, x: 3, z: 3 }
        ]
        zones.forEach(z => {
            const geo = new THREE.PlaneGeometry(1.3, 1.3)
            const mat = new THREE.MeshStandardMaterial({ color: z.color, roughness: 0.9 })
            const block = new THREE.Mesh(geo, mat)
            block.rotation.x = -Math.PI / 2
            block.position.set(z.x, 0.01, z.z)
            scene.add(block)
        })

        // Moving vehicle dots
        const vehicles = []
        const vehicleGeo = new THREE.SphereGeometry(0.06, 6, 6)
        const vehicleMat = new THREE.MeshBasicMaterial({ color: 0xe09400 })
        for (let i = 0; i < 12; i++) {
            const v = new THREE.Mesh(vehicleGeo, vehicleMat.clone())
            const isHorizontal = Math.random() > 0.5
            const lane = (Math.floor(Math.random() * 9) - 4) * 1.5
            v.position.set(isHorizontal ? -8 : lane, 0.05, isHorizontal ? lane : -8)
            v.userData = {
                speed: 0.01 + Math.random() * 0.02,
                isHorizontal,
                lane
            }
            vehicles.push(v)
            scene.add(v)
        }

        // Camera ping rings
        const pingGeo = new THREE.RingGeometry(0.15, 0.2, 16)
        const pingMat = new THREE.MeshBasicMaterial({ color: 0x0097a7, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
        const pings = []
        for (let i = 0; i < 5; i++) {
            const ping = new THREE.Mesh(pingGeo.clone(), pingMat.clone())
            ping.rotation.x = -Math.PI / 2
            ping.position.set(
                (Math.random() - 0.5) * 12,
                0.02,
                (Math.random() - 0.5) * 12
            )
            ping.userData.phase = Math.random() * Math.PI * 2
            pings.push(ping)
            scene.add(ping)
        }

        let isRendering = true
        document.addEventListener('visibilitychange', () => { isRendering = !document.hidden })

        const clock = new THREE.Clock()

        function animate() {
            requestAnimationFrame(animate)
            if (!isRendering) return

            const time = clock.getElapsedTime()

            // Move vehicles
            vehicles.forEach(v => {
                if (v.userData.isHorizontal) {
                    v.position.x += v.userData.speed
                    if (v.position.x > 8) v.position.x = -8
                } else {
                    v.position.z += v.userData.speed
                    if (v.position.z > 8) v.position.z = -8
                }
            })

            // Ping pulse
            pings.forEach(p => {
                const s = 1 + Math.sin(time * 2 + p.userData.phase) * 0.5
                p.scale.setScalar(s)
                p.material.opacity = 0.6 - Math.sin(time * 2 + p.userData.phase) * 0.3
            })

            renderer.render(scene, camera)
        }
        animate()

        // Scroll: camera pans
        ScrollTrigger.create({
            trigger: '.dashboard-hero',
            start: 'top top',
            end: 'bottom top',
            scroller: '[data-scroll-container]',
            onUpdate: (self) => {
                camera.position.x = self.progress * 4 - 2
            }
        })

        window.addEventListener('resize', () => {
            const a = canvas.clientWidth / canvas.clientHeight
            camera.left = -d * a; camera.right = d * a
            camera.updateProjectionMatrix()
            renderer.setSize(canvas.clientWidth, canvas.clientHeight)
        })

        // Filter buttons
        document.querySelectorAll('.map-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.map-filter-btn').forEach(b => b.classList.remove('active'))
                btn.classList.add('active')
            })
        })
    }

    /* ════════════════════════════════════════════════
       STAT COUNTERS
       ════════════════════════════════════════════════ */
    function initStatCounters() {
        document.querySelectorAll('.stat-card').forEach(card => {
            const valEl = card.querySelector('.stat-card-value')
            if (!valEl || !valEl.dataset.target) return

            const target = parseFloat(valEl.dataset.target)
            const suffix = valEl.dataset.suffix || ''

            ScrollTrigger.create({
                trigger: card,
                start: 'top 85%',
                scroller: '[data-scroll-container]',
                once: true,
                onEnter: () => animateCounter(valEl, target, 1.5, suffix)
            })
        })
    }

    /* ════════════════════════════════════════════════
       CHARTS — Canvas 2D with GSAP
       ════════════════════════════════════════════════ */
    function initCharts() {
        initLineChart()
        initBarChart()
        initDonutChart()
    }

    function initLineChart() {
        const canvas = document.getElementById('chart-line')
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width = canvas.clientWidth * 2
        const h = canvas.height = canvas.clientHeight * 2
        ctx.scale(2, 2)

        const cw = canvas.clientWidth
        const ch = canvas.clientHeight
        const data = [30, 45, 35, 60, 55, 70, 65, 80, 72, 85, 78, 90]
        const padding = 30

        const progress = { value: 0 }

        function draw() {
            ctx.clearRect(0, 0, cw, ch)

            // Grid lines
            ctx.strokeStyle = 'rgba(255,255,255,0.04)'
            ctx.lineWidth = 0.5
            for (let i = 0; i < 5; i++) {
                const y = padding + (i / 4) * (ch - padding * 2)
                ctx.beginPath()
                ctx.moveTo(padding, y)
                ctx.lineTo(cw - padding, y)
                ctx.stroke()
            }

            // Data line
            const points = data.map((d, i) => ({
                x: padding + (i / (data.length - 1)) * (cw - padding * 2),
                y: ch - padding - (d / 100) * (ch - padding * 2)
            }))

            const drawCount = Math.floor(progress.value * points.length)
            if (drawCount < 2) return

            // Gradient fill
            const grad = ctx.createLinearGradient(0, 0, 0, ch)
            grad.addColorStop(0, 'rgba(0,194,212,0.15)')
            grad.addColorStop(1, 'rgba(0,194,212,0)')

            ctx.beginPath()
            ctx.moveTo(points[0].x, ch - padding)
            for (let i = 0; i < drawCount; i++) {
                ctx.lineTo(points[i].x, points[i].y)
            }
            ctx.lineTo(points[drawCount - 1].x, ch - padding)
            ctx.fillStyle = grad
            ctx.fill()

            // Line
            ctx.beginPath()
            ctx.moveTo(points[0].x, points[0].y)
            for (let i = 1; i < drawCount; i++) {
                ctx.lineTo(points[i].x, points[i].y)
            }
            ctx.strokeStyle = '#0097a7'
            ctx.lineWidth = 2
            ctx.stroke()

            // Dot at end
            if (drawCount > 0) {
                const last = points[drawCount - 1]
                ctx.beginPath()
                ctx.arc(last.x, last.y, 4, 0, Math.PI * 2)
                ctx.fillStyle = '#0097a7'
                ctx.fill()
                ctx.beginPath()
                ctx.arc(last.x, last.y, 8, 0, Math.PI * 2)
                ctx.strokeStyle = 'rgba(0,194,212,0.3)'
                ctx.lineWidth = 1
                ctx.stroke()
            }
        }

        ScrollTrigger.create({
            trigger: canvas,
            start: 'top 85%',
            scroller: '[data-scroll-container]',
            once: true,
            onEnter: () => {
                gsap.to(progress, {
                    value: 1, duration: 2, ease: 'power3.out',
                    onUpdate: draw
                })
            }
        })
    }

    function initBarChart() {
        const canvas = document.getElementById('chart-bar')
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width = canvas.clientWidth * 2
        const h = canvas.height = canvas.clientHeight * 2
        ctx.scale(2, 2)

        const cw = canvas.clientWidth
        const ch = canvas.clientHeight
        const data = [65, 82, 45, 70, 55, 90]
        const labels = ['N', 'S', 'E', 'W', 'C', 'D']
        const colors = ['#0097a7', '#00a856', '#e09400', '#5a28b8', '#0097a7', '#00a856']
        const padding = 30

        const progress = { value: 0 }

        function draw() {
            ctx.clearRect(0, 0, cw, ch)

            const barWidth = (cw - padding * 2) / data.length * 0.6
            const gap = (cw - padding * 2) / data.length

            data.forEach((d, i) => {
                const barH = (d / 100) * (ch - padding * 2) * progress.value
                const x = padding + i * gap + (gap - barWidth) / 2
                const y = ch - padding - barH

                ctx.fillStyle = colors[i]
                ctx.globalAlpha = 0.8
                ctx.beginPath()
                ctx.roundRect(x, y, barWidth, barH, [3, 3, 0, 0])
                ctx.fill()
                ctx.globalAlpha = 1

                // Label
                ctx.fillStyle = '#5a6578'
                ctx.font = '10px "Space Grotesk"'
                ctx.textAlign = 'center'
                ctx.fillText(labels[i], x + barWidth / 2, ch - 10)
            })
        }

        ScrollTrigger.create({
            trigger: canvas,
            start: 'top 85%',
            scroller: '[data-scroll-container]',
            once: true,
            onEnter: () => {
                gsap.to(progress, {
                    value: 1, duration: 1.5, ease: 'power3.out',
                    onUpdate: draw
                })
            }
        })
    }

    function initDonutChart() {
        const canvas = document.getElementById('chart-donut')
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width = canvas.clientWidth * 2
        const h = canvas.height = canvas.clientHeight * 2
        ctx.scale(2, 2)

        const cw = canvas.clientWidth
        const ch = canvas.clientHeight
        const cx = cw / 2
        const cy = ch / 2
        const radius = Math.min(cw, ch) / 2 - 30
        const data = [35, 25, 20, 12, 8]
        const colors = ['#0097a7', '#00a856', '#e09400', '#5a28b8', '#d00035']
        const labels = ['Metro', 'Bus', 'Bike', 'Walk', 'Car']

        const progress = { value: 0 }

        function draw() {
            ctx.clearRect(0, 0, cw, ch)

            let startAngle = -Math.PI / 2
            const total = data.reduce((a, b) => a + b, 0)

            data.forEach((d, i) => {
                const sliceAngle = (d / total) * Math.PI * 2 * progress.value
                ctx.beginPath()
                ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle)
                ctx.arc(cx, cy, radius * 0.6, startAngle + sliceAngle, startAngle, true)
                ctx.closePath()
                ctx.fillStyle = colors[i]
                ctx.globalAlpha = 0.85
                ctx.fill()
                ctx.globalAlpha = 1
                startAngle += sliceAngle
            })

            // Center text
            ctx.fillStyle = '#1a1e2e'
            ctx.font = '600 20px "Space Grotesk"'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText(Math.round(progress.value * 100) + '%', cx, cy - 6)
            ctx.fillStyle = '#5a6578'
            ctx.font = '10px "Space Grotesk"'
            ctx.fillText('CAPACITY', cx, cy + 14)
        }

        ScrollTrigger.create({
            trigger: canvas,
            start: 'top 85%',
            scroller: '[data-scroll-container]',
            once: true,
            onEnter: () => {
                gsap.to(progress, {
                    value: 1, duration: 2, ease: 'power3.out',
                    onUpdate: draw
                })
            }
        })
    }

    /* ════════════════════════════════════════════════
       SYSTEM STATUS
       ════════════════════════════════════════════════ */
    function initSystemStatus() {
        // Animate status bars
        document.querySelectorAll('.status-card-bar-fill').forEach(bar => {
            const target = bar.dataset.fill || '0'
            bar.style.width = '0%'

            ScrollTrigger.create({
                trigger: bar,
                start: 'top 90%',
                scroller: '[data-scroll-container]',
                once: true,
                onEnter: () => {
                    setTimeout(() => { bar.style.width = target + '%' }, 200)
                }
            })
        })
    }
})()
