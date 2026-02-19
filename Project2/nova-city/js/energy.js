/* ═══════════════════════════════════════════════════
   NOVA CITY — ENERGY MODULE
   Power grid visualization, arc gauge, power sources
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        initEnergyScene()
        initArcGauge()
        initEnergyLineChart()
    }

    function initEnergyScene() {
        const canvas = document.getElementById('energy-canvas')
        if (!canvas || typeof THREE === 'undefined') return

        const scene = new THREE.Scene()
        scene.background = new THREE.Color(0xeef0f5)

        const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
        camera.position.set(0, 8, 8)
        camera.lookAt(0, 0, 0)

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
        renderer.setSize(canvas.clientWidth, canvas.clientHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

        scene.add(new THREE.AmbientLight(0xb0c0d0, 0.6))

        // Grid plane
        const gridGeo = new THREE.PlaneGeometry(14, 14, 14, 14)
        const gridMat = new THREE.MeshBasicMaterial({ color: 0xd8dce5, wireframe: true, transparent: true, opacity: 0.2 })
        const grid = new THREE.Mesh(gridGeo, gridMat)
        grid.rotation.x = -Math.PI / 2
        scene.add(grid)

        // Nodes
        const nodePositions = []
        for (let i = 0; i < 20; i++) {
            nodePositions.push({
                x: (Math.random() - 0.5) * 12,
                z: (Math.random() - 0.5) * 12
            })
        }

        const nodeMat = new THREE.MeshBasicMaterial({ color: 0x0097a7, transparent: true, opacity: 0.8 })
        const nodeGeo = new THREE.SphereGeometry(0.12, 8, 8)
        nodePositions.forEach(pos => {
            const node = new THREE.Mesh(nodeGeo, nodeMat.clone())
            node.position.set(pos.x, 0.1, pos.z)
            scene.add(node)
        })

        // Edges
        const edgeMat = new THREE.LineBasicMaterial({ color: 0x0097a7, transparent: true, opacity: 0.15 })
        for (let i = 0; i < nodePositions.length; i++) {
            for (let j = i + 1; j < nodePositions.length; j++) {
                const dx = nodePositions[i].x - nodePositions[j].x
                const dz = nodePositions[i].z - nodePositions[j].z
                if (Math.sqrt(dx * dx + dz * dz) < 4) {
                    const geo = new THREE.BufferGeometry().setFromPoints([
                        new THREE.Vector3(nodePositions[i].x, 0.1, nodePositions[i].z),
                        new THREE.Vector3(nodePositions[j].x, 0.1, nodePositions[j].z)
                    ])
                    scene.add(new THREE.Line(geo, edgeMat))
                }
            }
        }

        // Energy pulses — small spheres that travel along edges
        const pulseMat = new THREE.MeshBasicMaterial({ color: 0xe09400, transparent: true, opacity: 0.9 })
        const pulseGeo = new THREE.SphereGeometry(0.06, 6, 6)
        const pulses = []

        for (let i = 0; i < 8; i++) {
            const a = Math.floor(Math.random() * nodePositions.length)
            let b = a
            while (b === a) b = Math.floor(Math.random() * nodePositions.length)

            const pulse = new THREE.Mesh(pulseGeo, pulseMat.clone())
            pulse.userData = {
                from: nodePositions[a],
                to: nodePositions[b],
                progress: Math.random(),
                speed: 0.003 + Math.random() * 0.005
            }
            scene.add(pulse)
            pulses.push(pulse)
        }

        let isRendering = true
        document.addEventListener('visibilitychange', () => { isRendering = !document.hidden })

        function animate() {
            requestAnimationFrame(animate)
            if (!isRendering) return

            pulses.forEach(p => {
                p.userData.progress += p.userData.speed
                if (p.userData.progress > 1) {
                    p.userData.progress = 0
                    const newIdx = Math.floor(Math.random() * nodePositions.length)
                    p.userData.from = p.userData.to
                    p.userData.to = nodePositions[newIdx]
                }
                const t = p.userData.progress
                p.position.x = p.userData.from.x + (p.userData.to.x - p.userData.from.x) * t
                p.position.z = p.userData.from.z + (p.userData.to.z - p.userData.from.z) * t
                p.position.y = 0.15
                p.material.opacity = 0.9 - Math.abs(t - 0.5) * 0.8
            })

            renderer.render(scene, camera)
        }
        animate()

        window.addEventListener('resize', () => {
            camera.aspect = canvas.clientWidth / canvas.clientHeight
            camera.updateProjectionMatrix()
            renderer.setSize(canvas.clientWidth, canvas.clientHeight)
        })
    }

    function initArcGauge() {
        const canvas = document.getElementById('gauge-canvas')
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        canvas.width = 400
        canvas.height = 400
        const cx = 200, cy = 200, radius = 150

        const progress = { value: 0 }
        const percentEl = document.querySelector('.gauge-percent')

        function draw() {
            ctx.clearRect(0, 0, 400, 400)

            // Background arc
            ctx.beginPath()
            ctx.arc(cx, cy, radius, 0.75 * Math.PI, 2.25 * Math.PI)
            ctx.strokeStyle = 'rgba(255,255,255,0.06)'
            ctx.lineWidth = 12
            ctx.lineCap = 'round'
            ctx.stroke()

            // Progress arc
            const startAngle = 0.75 * Math.PI
            const endAngle = startAngle + (1.5 * Math.PI) * (progress.value / 100)

            const grad = ctx.createLinearGradient(50, 350, 350, 50)
            grad.addColorStop(0, '#00a856')
            grad.addColorStop(0.5, '#e09400')
            grad.addColorStop(1, '#d00035')

            ctx.beginPath()
            ctx.arc(cx, cy, radius, startAngle, endAngle)
            ctx.strokeStyle = grad
            ctx.lineWidth = 12
            ctx.lineCap = 'round'
            ctx.stroke()

            // Glow dot at tip
            const tipX = cx + Math.cos(endAngle) * radius
            const tipY = cy + Math.sin(endAngle) * radius
            ctx.beginPath()
            ctx.arc(tipX, tipY, 8, 0, Math.PI * 2)
            ctx.fillStyle = 'rgba(0, 151, 167,0.6)'
            ctx.fill()
            ctx.beginPath()
            ctx.arc(tipX, tipY, 4, 0, Math.PI * 2)
            ctx.fillStyle = '#0097a7'
            ctx.fill()

            if (percentEl) percentEl.textContent = Math.round(progress.value) + '%'
        }

        ScrollTrigger.create({
            trigger: canvas,
            start: 'top 85%',
            scroller: '[data-scroll-container]',
            once: true,
            onEnter: () => {
                gsap.to(progress, {
                    value: 68, duration: 2, ease: 'power3.out',
                    onUpdate: draw
                })
            }
        })
    }

    function initEnergyLineChart() {
        const canvas = document.getElementById('energy-line-chart')
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width = canvas.clientWidth * 2
        const h = canvas.height = canvas.clientHeight * 2
        ctx.scale(2, 2)

        const cw = canvas.clientWidth
        const ch = canvas.clientHeight
        const data = [40, 35, 50, 45, 60, 55, 70, 65, 75, 68, 72, 80]
        const padding = 20

        ScrollTrigger.create({
            trigger: canvas,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
            scroller: '[data-scroll-container]',
            onUpdate: (self) => {
                ctx.clearRect(0, 0, cw, ch)

                const drawCount = Math.floor(self.progress * data.length) + 1
                const points = data.slice(0, drawCount).map((d, i) => ({
                    x: padding + (i / (data.length - 1)) * (cw - padding * 2),
                    y: ch - padding - (d / 100) * (ch - padding * 2)
                }))

                if (points.length < 2) return

                const grad = ctx.createLinearGradient(0, 0, 0, ch)
                grad.addColorStop(0, 'rgba(0, 151, 167,0.1)')
                grad.addColorStop(1, 'rgba(0, 151, 167,0)')

                ctx.beginPath()
                ctx.moveTo(points[0].x, ch - padding)
                points.forEach(p => ctx.lineTo(p.x, p.y))
                ctx.lineTo(points[points.length - 1].x, ch - padding)
                ctx.fillStyle = grad
                ctx.fill()

                ctx.beginPath()
                ctx.moveTo(points[0].x, points[0].y)
                for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y)
                ctx.strokeStyle = '#0097a7'
                ctx.lineWidth = 2
                ctx.stroke()
            }
        })
    }
})()
