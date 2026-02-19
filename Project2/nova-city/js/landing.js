/* ═══════════════════════════════════════════════════
   NOVA CITY — LANDING PAGE JAVASCRIPT
   Hero Three.js city, module showcase scroll,
   impact counters, step reveals
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        initHeroCity()
        initHeroAnimations()
        initModuleShowcase()
        initImpactNumbers()
        initStepPanels()
        initFooterCTA()
    }

    /* ════════════════════════════════════════════════
       HERO — Isometric City (Three.js)
       ════════════════════════════════════════════════ */
    function initHeroCity() {
        const container = document.getElementById('hero-city-canvas')
        if (!container || typeof THREE === 'undefined') return

        const scene = new THREE.Scene()
        scene.fog = new THREE.Fog(0xeef0f5, 8, 25)

        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100)
        camera.position.set(8, 10, 8)
        camera.lookAt(0, 0, 0)

        const renderer = new THREE.WebGLRenderer({ canvas: container, antialias: true, alpha: true })
        renderer.setSize(container.clientWidth, container.clientHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

        // Lighting
        const ambient = new THREE.AmbientLight(0xb0c0d0, 0.6)
        scene.add(ambient)

        const cyanLight = new THREE.PointLight(0x0097a7, 1.5, 20)
        cyanLight.position.set(-3, 2, -3)
        scene.add(cyanLight)

        const purpleLight = new THREE.PointLight(0x5a28b8, 1.2, 20)
        purpleLight.position.set(4, 2, 4)
        scene.add(purpleLight)

        // Ground plane
        const groundGeo = new THREE.PlaneGeometry(16, 16)
        const groundMat = new THREE.MeshStandardMaterial({
            color: 0xd8dce5, transparent: true, opacity: 0.8
        })
        const ground = new THREE.Mesh(groundGeo, groundMat)
        ground.rotation.x = -Math.PI / 2
        ground.position.y = -0.01
        scene.add(ground)

        // Buildings — instanced approach
        const buildings = new THREE.Group()
        const gridSize = 8
        const spacing = 1.4

        for (let x = 0; x < gridSize; x++) {
            for (let z = 0; z < gridSize; z++) {
                if (Math.random() < 0.2) continue // gaps

                const height = 0.5 + Math.random() * 4
                const width = 0.4 + Math.random() * 0.5
                const depth = 0.4 + Math.random() * 0.5

                const geo = new THREE.BoxGeometry(width, height, depth)
                const mat = new THREE.MeshStandardMaterial({
                    color: 0xe0e4ed,
                    roughness: 0.8,
                    metalness: 0.2
                })
                const building = new THREE.Mesh(geo, mat)
                building.position.set(
                    (x - gridSize / 2) * spacing + (Math.random() - 0.5) * 0.3,
                    height / 2,
                    (z - gridSize / 2) * spacing + (Math.random() - 0.5) * 0.3
                )
                buildings.add(building)

                // Random window lights
                const windowCount = Math.floor(Math.random() * 5) + 1
                for (let w = 0; w < windowCount; w++) {
                    const wGeo = new THREE.PlaneGeometry(0.08, 0.06)
                    const wMat = new THREE.MeshBasicMaterial({
                        color: Math.random() > 0.5 ? 0x0097a7 : 0xe09400,
                        transparent: true,
                        opacity: 0.4 + Math.random() * 0.6
                    })
                    const win = new THREE.Mesh(wGeo, wMat)
                    const side = Math.floor(Math.random() * 4)
                    const wy = Math.random() * height * 0.8 + height * 0.1

                    if (side === 0) { win.position.set(width / 2 + 0.01, wy - height / 2, (Math.random() - 0.5) * depth * 0.8); win.rotation.y = Math.PI / 2 }
                    else if (side === 1) { win.position.set(-width / 2 - 0.01, wy - height / 2, (Math.random() - 0.5) * depth * 0.8); win.rotation.y = -Math.PI / 2 }
                    else if (side === 2) { win.position.set((Math.random() - 0.5) * width * 0.8, wy - height / 2, depth / 2 + 0.01) }
                    else { win.position.set((Math.random() - 0.5) * width * 0.8, wy - height / 2, -depth / 2 - 0.01); win.rotation.y = Math.PI }

                    building.add(win)
                }
            }
        }
        scene.add(buildings)

        // Glow plane at base
        const glowGeo = new THREE.PlaneGeometry(16, 16)
        const glowMat = new THREE.MeshBasicMaterial({
            color: 0x0097a7, transparent: true, opacity: 0.02
        })
        const glow = new THREE.Mesh(glowGeo, glowMat)
        glow.rotation.x = -Math.PI / 2
        glow.position.y = 0.01
        scene.add(glow)

        let isRendering = true
        document.addEventListener('visibilitychange', () => { isRendering = !document.hidden })

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        function animate() {
            requestAnimationFrame(animate)
            if (!isRendering) return

            if (!reducedMotion) {
                buildings.rotation.y += 0.0001
            }

            renderer.render(scene, camera)
        }
        animate()

        // Scroll: buildings sink
        ScrollTrigger.create({
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scroller: '[data-scroll-container]',
            onUpdate: (self) => {
                buildings.position.y = -self.progress * 3
            }
        })

        window.addEventListener('resize', () => {
            camera.aspect = container.clientWidth / container.clientHeight
            camera.updateProjectionMatrix()
            renderer.setSize(container.clientWidth, container.clientHeight)
        })
    }

    /* ════════════════════════════════════════════════
       HERO — Text Animations
       ════════════════════════════════════════════════ */
    function initHeroAnimations() {
        // Hero rule
        gsap.to('.hero-rule', {
            width: 120,
            duration: 0.8,
            delay: 1.4,
            ease: 'power3.out'
        })

        // Bottom bar columns
        gsap.from('.hero-bottom-col', {
            y: 20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
            delay: 1.8,
            ease: 'power3.out'
        })
    }

    /* ════════════════════════════════════════════════
       MODULE SHOWCASE — Horizontal Scroll
       ════════════════════════════════════════════════ */
    function initModuleShowcase() {
        const section = document.querySelector('.modules-section')
        const track = document.querySelector('.modules-track')
        if (!section || !track) return

        // Wait for layout
        setTimeout(() => {
            const trackWidth = track.scrollWidth
            const viewWidth = window.innerWidth

            ScrollTrigger.create({
                trigger: section,
                start: 'top top',
                end: '+=' + (trackWidth - viewWidth + 200),
                pin: true,
                scrub: 1,
                scroller: '[data-scroll-container]',
                onUpdate: (self) => {
                    gsap.set(track, {
                        x: -self.progress * (trackWidth - viewWidth)
                    })
                }
            })
        }, 600)

        // Module card SVG animations speed up on hover
        document.querySelectorAll('.module-card').forEach(card => {
            const svgAnims = card.querySelectorAll('[data-anim]')
            card.addEventListener('mouseenter', () => {
                svgAnims.forEach(el => el.style.animationDuration = '1s')
            })
            card.addEventListener('mouseleave', () => {
                svgAnims.forEach(el => el.style.animationDuration = '')
            })
        })
    }

    /* ════════════════════════════════════════════════
       IMPACT NUMBERS
       ════════════════════════════════════════════════ */
    function initImpactNumbers() {
        const stats = document.querySelectorAll('.impact-stat')
        stats.forEach(stat => {
            const numEl = stat.querySelector('.impact-stat-number')
            const ruleEl = stat.querySelector('.impact-stat-rule')
            const target = parseFloat(numEl.dataset.target || 0)
            const suffix = numEl.dataset.suffix || ''

            ScrollTrigger.create({
                trigger: stat,
                start: 'top 80%',
                scroller: '[data-scroll-container]',
                once: true,
                onEnter: () => {
                    gsap.to(ruleEl, { width: '100%', duration: 0.6, ease: 'power3.out' })
                    setTimeout(() => animateCounter(numEl, target, 2, suffix), 300)
                }
            })
        })

        // Separators fade in
        gsap.from('.impact-stat::after', {
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.impact-section',
                start: 'top 60%',
                scroller: '[data-scroll-container]'
            }
        })
    }

    /* ════════════════════════════════════════════════
       STEP PANELS
       ════════════════════════════════════════════════ */
    function initStepPanels() {
        document.querySelectorAll('.step-panel').forEach(panel => {
            ScrollTrigger.create({
                trigger: panel,
                start: 'top 80%',
                scroller: '[data-scroll-container]',
                once: true,
                onEnter: () => {
                    gsap.from(panel.querySelector('.step-bg-num'), {
                        x: -60, opacity: 0, duration: 1, ease: 'power3.out'
                    })
                    gsap.from(panel.querySelector('.step-content'), {
                        y: 40, opacity: 0, duration: 0.8, delay: 0.2, ease: 'power3.out'
                    })
                    gsap.from(panel.querySelector('.step-diagram'), {
                        x: 40, opacity: 0, duration: 0.8, delay: 0.4, ease: 'power3.out'
                    })
                }
            })
        })
    }

    /* ════════════════════════════════════════════════
       FOOTER CTA
       ════════════════════════════════════════════════ */
    function initFooterCTA() {
        // Bottom bar
        gsap.from('.footer-bar .bottom-bar-col', {
            y: 20, opacity: 0,
            stagger: 0.1, duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.footer-cta-section',
                start: 'top 60%',
                scroller: '[data-scroll-container]'
            }
        })
    }
})()
