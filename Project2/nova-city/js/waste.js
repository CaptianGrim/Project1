/* ═══════════════════════════════════════════════════
   NOVA CITY — WASTE MODULE
   3D bin array, collection calendar, flip cards
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        initWasteScene()
        initFlipCards()
    }

    function initWasteScene() {
        const canvas = document.getElementById('waste-canvas')
        if (!canvas || typeof THREE === 'undefined') return

        const scene = new THREE.Scene()
        scene.background = new THREE.Color(0xeef0f5)

        const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
        camera.position.set(6, 6, 6)
        camera.lookAt(0, 0, 0)

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
        renderer.setSize(canvas.clientWidth, canvas.clientHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

        scene.add(new THREE.AmbientLight(0xb0c0d0, 0.8))
        const dirLight = new THREE.DirectionalLight(0xffffff, 0.4)
        dirLight.position.set(5, 8, 5)
        scene.add(dirLight)

        // Ground
        const ground = new THREE.Mesh(
            new THREE.PlaneGeometry(12, 12),
            new THREE.MeshStandardMaterial({ color: 0xd8dce5, roughness: 0.9 })
        )
        ground.rotation.x = -Math.PI / 2
        scene.add(ground)

        // Bins — 5x4 grid
        const bins = []
        const rows = 4, cols = 5
        const spacing = 1.8

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const group = new THREE.Group()
                const x = (c - (cols - 1) / 2) * spacing
                const z = (r - (rows - 1) / 2) * spacing
                group.position.set(x, 0, z)

                // Bin body (cylinder)
                const fillPercent = 20 + Math.random() * 80
                const binColor = fillPercent > 80 ? 0xe8003d : fillPercent > 50 ? 0xe09400 : 0x00a856

                const body = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.35, 0.3, 1, 12),
                    new THREE.MeshStandardMaterial({ color: 0x1a1d2e, roughness: 0.8 })
                )
                body.position.y = 0.5
                group.add(body)

                // Lid
                const lid = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.37, 0.37, 0.08, 12),
                    new THREE.MeshStandardMaterial({ color: 0x2a2d3e, roughness: 0.7 })
                )
                lid.position.y = 1.04
                group.add(lid)

                // Fill level
                const fillH = (fillPercent / 100) * 0.9
                const fill = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.28, 0.24, fillH, 12),
                    new THREE.MeshStandardMaterial({ color: binColor, transparent: true, opacity: 0.7 })
                )
                fill.position.y = 0.1 + fillH / 2
                group.add(fill)

                // Red pulse for near-capacity
                if (fillPercent > 80) {
                    const warnLight = new THREE.PointLight(0xe8003d, 0.8, 2)
                    warnLight.position.y = 1.5
                    group.add(warnLight)
                    bins.push({ group, warnLight, phase: Math.random() * Math.PI * 2 })
                } else {
                    bins.push({ group })
                }

                scene.add(group)
            }
        }

        let isRendering = true
        document.addEventListener('visibilitychange', () => { isRendering = !document.hidden })
        const clock = new THREE.Clock()

        function animate() {
            requestAnimationFrame(animate)
            if (!isRendering) return

            const time = clock.getElapsedTime()

            // Auto-rotate camera
            camera.position.x = Math.cos(time * 0.15) * 8
            camera.position.z = Math.sin(time * 0.15) * 8
            camera.lookAt(0, 0, 0)

            // Pulse warning lights
            bins.forEach(b => {
                if (b.warnLight) {
                    b.warnLight.intensity = 0.4 + Math.sin(time * 4 + b.phase) * 0.4
                }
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

    function initFlipCards() {
        document.querySelectorAll('.flip-card').forEach(card => {
            const inner = card.querySelector('.flip-card-inner')
            let flipped = false

            card.addEventListener('mouseenter', () => {
                if (!flipped) {
                    gsap.to(inner, { rotationY: 180, duration: 0.6, ease: 'power2.inOut' })
                    flipped = true
                }
            })
            card.addEventListener('mouseleave', () => {
                if (flipped) {
                    gsap.to(inner, { rotationY: 0, duration: 0.6, ease: 'power2.inOut' })
                    flipped = false
                }
            })
        })
    }
})()
