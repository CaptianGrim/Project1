/* ═══════════════════════════════════════════════════
   NOVA CITY — GLOBAL JAVASCRIPT
   Loader, Cursor, Locomotive Scroll, GSAP Setup,
   Three.js Background, Nav, Transitions, Utilities
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    /* ── State ── */
    const STATE = {
        mouseX: window.innerWidth / 2,
        mouseY: window.innerHeight / 2,
        ringX: window.innerWidth / 2,
        ringY: window.innerHeight / 2,
        scrollInstance: null,
        threeRenderer: null,
        threeScene: null,
        gsapCtx: null,
        loaded: false,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }

    /* ════════════════════════════════════════════════
       1. CUSTOM CURSOR
       ════════════════════════════════════════════════ */
    function initCursor() {
        const dot = document.getElementById('cursor-dot')
        const ring = document.getElementById('cursor-ring')
        if (!dot || !ring) return

        document.addEventListener('mousemove', (e) => {
            STATE.mouseX = e.clientX
            STATE.mouseY = e.clientY
            dot.style.left = e.clientX + 'px'
            dot.style.top = e.clientY + 'px'
        })

        document.addEventListener('mousedown', () => document.body.classList.add('cursor-press'))
        document.addEventListener('mouseup', () => document.body.classList.remove('cursor-press'))

        // Lerp ring follow
        function animateRing() {
            STATE.ringX += (STATE.mouseX - STATE.ringX) * 0.12
            STATE.ringY += (STATE.mouseY - STATE.ringY) * 0.12
            ring.style.left = STATE.ringX + 'px'
            ring.style.top = STATE.ringY + 'px'
            requestAnimationFrame(animateRing)
        }
        animateRing()

        // Cursor states
        const hoverEls = document.querySelectorAll('a, button, .card, .nav-item, .btn, .pill, .cta-link, .nav-link, .nav-hamburger, .mobile-link')
        hoverEls.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'))
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'))
        })

        const textEls = document.querySelectorAll('h1, h2, .editorial-text, .text-hero')
        textEls.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-text'))
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-text'))
        })
    }

    /* ════════════════════════════════════════════════
       2. CURSOR RIPPLES
       ════════════════════════════════════════════════ */
    function initRipples() {
        document.addEventListener('click', (e) => {
            const ripple = document.createElement('div')
            ripple.className = 'cursor-ripple'
            ripple.style.left = e.clientX + 'px'
            ripple.style.top = e.clientY + 'px'
            document.body.appendChild(ripple)
            gsap.to(ripple, {
                scale: 3,
                opacity: 0,
                duration: 0.6,
                ease: 'power2.out',
                onComplete: () => ripple.remove()
            })
        })
    }

    /* ════════════════════════════════════════════════
       3. CARD HOVER SPOTLIGHT
       ════════════════════════════════════════════════ */
    function initCardSpotlight() {
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect()
                card.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px')
                card.style.setProperty('--mouse-y', (e.clientY - rect.top) + 'px')
            })
        })
    }

    /* ════════════════════════════════════════════════
       4. REACTIVE GRADIENT BACKGROUND
       ════════════════════════════════════════════════ */
    function initReactiveGradient() {
        const heroBg = document.querySelector('.reactive-bg')
        if (!heroBg) return
        let gx = 50, gy = 50

        function updateGradient() {
            const tx = (STATE.mouseX / window.innerWidth) * 100
            const ty = (STATE.mouseY / window.innerHeight) * 100
            gx += (tx - gx) * 0.05
            gy += (ty - gy) * 0.05
            heroBg.style.background = `radial-gradient(ellipse at ${gx}% ${gy}%, rgba(0, 151, 167,0.08) 0%, transparent 60%)`
            requestAnimationFrame(updateGradient)
        }
        updateGradient()
    }

    /* ════════════════════════════════════════════════
       5. LOCOMOTIVE SCROLL + SCROLLTRIGGER PROXY
       ════════════════════════════════════════════════ */
    function initLocomotiveScroll() {
        const container = document.querySelector('[data-scroll-container]')
        if (!container) return null

        const scroll = new LocomotiveScroll({
            el: container,
            smooth: true,
            multiplier: 0.85,
            lerp: 0.08,
            smartphone: { smooth: true },
            tablet: { smooth: true }
        })

        ScrollTrigger.scrollerProxy('[data-scroll-container]', {
            scrollTop(value) {
                return arguments.length
                    ? scroll.scrollTo(value, { duration: 0, disableLerp: true })
                    : scroll.scroll.instance.scroll.y
            },
            getBoundingClientRect() {
                return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
            },
            pinType: container.style.transform ? 'transform' : 'fixed'
        })

        scroll.on('scroll', ScrollTrigger.update)
        ScrollTrigger.addEventListener('refresh', () => scroll.update())

        // Multiple refresh passes to handle late-loading content and fonts
        setTimeout(() => ScrollTrigger.refresh(), 300)
        setTimeout(() => ScrollTrigger.refresh(), 1000)
        setTimeout(() => { scroll.update(); ScrollTrigger.refresh() }, 2000)

        STATE.scrollInstance = scroll
        return scroll
    }

    /* ════════════════════════════════════════════════
       6. METALAB LOADER
       ════════════════════════════════════════════════ */
    function initLoader() {
        const loader = document.getElementById('loader')
        if (!loader) { onLoadComplete(); return }

        const progressBar = loader.querySelector('.loader-progress')
        const digitEls = loader.querySelectorAll('.digit-inner')
        let progress = 0
        const startTime = Date.now()

        function setCounter(val) {
            const str = String(Math.min(Math.floor(val), 100)).padStart(3, '0')
            digitEls.forEach((el, i) => {
                const digit = parseInt(str[i])
                el.style.transform = `translateY(-${digit * 1.15}em)`
            })
        }

        // Simulate loading progress
        const progressInterval = setInterval(() => {
            const elapsed = Date.now() - startTime
            progress = Math.min(progress + Math.random() * 8 + 2, 90)
            if (progressBar) progressBar.style.width = progress + '%'
            setCounter(progress)
        }, 100)

        function finishLoad() {
            clearInterval(progressInterval)
            // Animate to 100
            if (progressBar) progressBar.style.width = '100%'
            setCounter(100)

            setTimeout(() => {
                // Slide loader up
                gsap.to(loader, {
                    y: '-100%',
                    duration: 1,
                    ease: 'power4.inOut',
                    onComplete: () => {
                        loader.style.display = 'none'
                        onLoadComplete()
                    }
                })

                // Page content settle
                const scrollContainer = document.querySelector('[data-scroll-container]')
                if (scrollContainer) {
                    gsap.from(scrollContainer, {
                        scale: 1.05,
                        duration: 1.2,
                        ease: 'power3.out'
                    })
                }
            }, 400)
        }

        if (document.readyState === 'complete') {
            setTimeout(finishLoad, 800)
        } else {
            window.addEventListener('load', () => setTimeout(finishLoad, 400))
        }
    }

    function onLoadComplete() {
        STATE.loaded = true

        // Nav entrance
        const navBrand = document.querySelector('.nav-brand')
        if (navBrand) {
            setTimeout(() => navBrand.classList.add('revealed'), 200)
        }

        const navLinks = document.querySelectorAll('.nav-link')
        if (navLinks.length) {
            gsap.from(navLinks, {
                y: -20,
                opacity: 0,
                stagger: 0.06,
                duration: 0.6,
                ease: 'power3.out',
                delay: 0.3
            })
        }

        // Trigger page-specific init
        if (typeof window.onNovaReady === 'function') {
            window.onNovaReady()
        }

        // Init kinetic text
        initKineticText()
    }

    /* ════════════════════════════════════════════════
       7. PAGE TRANSITIONS
       ════════════════════════════════════════════════ */
    function initPageTransitions() {
        const wipe = document.getElementById('transition-wipe')
        if (!wipe) return

        // Entry animation — slide wipe out
        gsap.set(wipe, { y: '0%' })
        setTimeout(() => {
            gsap.to(wipe, {
                y: '-100%',
                duration: 0.8,
                ease: 'power4.inOut',
                delay: 0.05
            })
        }, 50)

        // Intercept internal links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]')
            if (!link) return
            if (link.hostname !== location.hostname) return
            if (link.getAttribute('href').startsWith('#')) return

            e.preventDefault()
            const href = link.href

            // Cleanup
            if (STATE.scrollInstance) STATE.scrollInstance.destroy()

            gsap.to(wipe, {
                y: '0%',
                duration: 0.5,
                ease: 'power4.inOut',
                onComplete: () => { window.location.href = href }
            })
        })
    }

    /* ════════════════════════════════════════════════
       8. NAVIGATION
       ════════════════════════════════════════════════ */
    function initNav() {
        const nav = document.getElementById('main-nav')
        if (!nav) return

        // Scroll state
        if (STATE.scrollInstance) {
            STATE.scrollInstance.on('scroll', (args) => {
                if (args.scroll.y > 50) {
                    nav.classList.add('scrolled')
                } else {
                    nav.classList.remove('scrolled')
                }
            })
        }

        // Active link
        const path = window.location.pathname
        document.querySelectorAll('.nav-link').forEach(link => {
            const href = link.getAttribute('href')
            if (path.endsWith(href) || (href === 'dashboard.html' && path.includes('dashboard'))) {
                link.classList.add('active')
            }
        })

        // Clock
        const clock = document.querySelector('.nav-clock')
        if (clock) {
            function updateClock() {
                const now = new Date()
                clock.textContent = now.toLocaleTimeString('en-US', {
                    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
                })
            }
            updateClock()
            setInterval(updateClock, 1000)
        }

        // Mobile menu
        const hamburger = document.querySelector('.nav-hamburger')
        const mobileMenu = document.getElementById('mobile-menu')
        if (hamburger && mobileMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('open')
                mobileMenu.classList.toggle('open')

                if (mobileMenu.classList.contains('open')) {
                    gsap.from('.mobile-link', {
                        y: 40,
                        opacity: 0,
                        stagger: 0.08,
                        duration: 0.6,
                        ease: 'power3.out'
                    })
                }
            })
        }
    }

    /* ════════════════════════════════════════════════
       9. KINETIC TYPOGRAPHY (SplitType + GSAP)
       ════════════════════════════════════════════════ */
    function initKineticText() {
        if (typeof SplitType === 'undefined') return

        const headings = document.querySelectorAll('[data-split]')
        headings.forEach(el => {
            if (el.dataset.splitDone) return
            el.dataset.splitDone = 'true'

            const split = new SplitType(el, { types: 'chars,words' })
            const type = el.dataset.split || 'default'

            if (type === 'hero') {
                gsap.from(split.chars, {
                    opacity: 0,
                    y: 120,
                    skewY: 8,
                    stagger: 0.015,
                    duration: 1.2,
                    ease: 'power4.out',
                    delay: parseFloat(el.dataset.splitDelay || 0)
                })
            } else if (type === 'data') {
                gsap.from(split.words, {
                    opacity: 0,
                    y: 20,
                    stagger: 0.05,
                    duration: 0.6,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        scroller: '[data-scroll-container]'
                    }
                })
            } else {
                gsap.from(split.chars, {
                    opacity: 0,
                    y: 60,
                    rotateX: -90,
                    stagger: 0.02,
                    duration: 0.8,
                    ease: 'power4.out',
                    transformOrigin: '0% 50% -50',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        scroller: '[data-scroll-container]'
                    }
                })
            }
        })
    }

    /* ════════════════════════════════════════════════
       10. THREE.JS PARTICLE BACKGROUND
       ════════════════════════════════════════════════ */
    function initThreeBackground() {
        const canvas = document.getElementById('bg-canvas')
        if (!canvas || typeof THREE === 'undefined') return

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
        camera.position.z = 12

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
        renderer.setSize(window.innerWidth, window.innerHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

        STATE.threeRenderer = renderer
        STATE.threeScene = scene

        // Nodes
        const nodeCount = 120
        const positions = []
        const nodeGeo = new THREE.SphereGeometry(0.05, 8, 8)
        const nodeMat = new THREE.MeshBasicMaterial({ color: 0x1a1e2e, transparent: true, opacity: 0.12 })
        const cyanMat = new THREE.MeshBasicMaterial({ color: 0x0097a7, transparent: true, opacity: 0.4 })

        const nodesGroup = new THREE.Group()
        const accentIndices = new Set()
        while (accentIndices.size < 15) accentIndices.add(Math.floor(Math.random() * nodeCount))

        for (let i = 0; i < nodeCount; i++) {
            const x = (Math.random() - 0.5) * 20
            const y = (Math.random() - 0.5) * 16
            const z = (Math.random() - 0.5) * 10
            positions.push(new THREE.Vector3(x, y, z))

            const mesh = new THREE.Mesh(nodeGeo, accentIndices.has(i) ? cyanMat.clone() : nodeMat.clone())
            mesh.position.set(x, y, z)
            mesh.userData.isAccent = accentIndices.has(i)
            mesh.userData.baseScale = 1
            nodesGroup.add(mesh)
        }
        scene.add(nodesGroup)

        // Edges
        const edgePositions = []
        const distThreshold = 3.5
        for (let i = 0; i < nodeCount; i++) {
            for (let j = i + 1; j < nodeCount; j++) {
                if (positions[i].distanceTo(positions[j]) < distThreshold) {
                    edgePositions.push(positions[i].x, positions[i].y, positions[i].z)
                    edgePositions.push(positions[j].x, positions[j].y, positions[j].z)
                }
            }
        }

        const edgeGeo = new THREE.BufferGeometry()
        edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3))
        const edgeMat = new THREE.LineBasicMaterial({ color: 0x1a1e2e, transparent: true, opacity: 0.04 })
        const edges = new THREE.LineSegments(edgeGeo, edgeMat)
        scene.add(edges)

        let isRendering = true
        document.addEventListener('visibilitychange', () => {
            isRendering = !document.hidden
        })

        let scrollVelocity = 0
        if (STATE.scrollInstance) {
            STATE.scrollInstance.on('scroll', (args) => {
                scrollVelocity = args.speed || 0
            })
        }

        const clock = new THREE.Clock()

        function animate() {
            requestAnimationFrame(animate)
            if (!isRendering || STATE.reducedMotion) return

            const time = clock.getElapsedTime()

            // Slow rotation
            nodesGroup.rotation.y += 0.0003
            edges.rotation.y = nodesGroup.rotation.y

            // Scroll drift
            nodesGroup.position.y += scrollVelocity * 0.0005

            // Camera tilt based on cursor
            const targetRx = ((STATE.mouseY / window.innerHeight) - 0.5) * 0.1
            const targetRy = ((STATE.mouseX / window.innerWidth) - 0.5) * 0.1
            camera.rotation.x += (targetRx - camera.rotation.x) * 0.02
            camera.rotation.y += (targetRy - camera.rotation.y) * 0.02

            // Pulse accent nodes
            nodesGroup.children.forEach((node, i) => {
                if (node.userData.isAccent) {
                    const s = 1 + Math.sin(time * 2 + i) * 0.3
                    node.scale.setScalar(s)
                }
            })

            renderer.render(scene, camera)
        }
        animate()

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight
            camera.updateProjectionMatrix()
            renderer.setSize(window.innerWidth, window.innerHeight)
        })
    }

    /* ════════════════════════════════════════════════
       11. VERTICAL PAGE NUMBERS
       ════════════════════════════════════════════════ */
    function initPageNumbers() {
        const nums = document.querySelectorAll('.page-num')
        if (!nums.length) return

        const sections = document.querySelectorAll('[data-section-id]')
        sections.forEach((section, i) => {
            ScrollTrigger.create({
                trigger: section,
                start: 'top center',
                end: 'bottom center',
                scroller: '[data-scroll-container]',
                onEnter: () => setActiveNum(i),
                onEnterBack: () => setActiveNum(i)
            })
        })

        function setActiveNum(index) {
            nums.forEach((n, i) => n.classList.toggle('active', i === index))
        }
        if (nums.length) nums[0].classList.add('active')
    }

    /* ════════════════════════════════════════════════
       12. BUTTON PULSE
       ════════════════════════════════════════════════ */
    function initButtonPulse() {
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', () => {
                btn.classList.add('pulsed')
                setTimeout(() => btn.classList.remove('pulsed'), 600)
            })
        })
    }

    /* ════════════════════════════════════════════════
       13. SCROLL-TRIGGERED REVEALS
       ════════════════════════════════════════════════ */
    function initScrollReveals() {
        // Batch stat cards
        const statCards = document.querySelectorAll('.stat-card')
        if (statCards.length) {
            ScrollTrigger.batch(statCards, {
                scroller: '[data-scroll-container]',
                onEnter: (els) => gsap.from(els, {
                    opacity: 0, y: 40, stagger: 0.1, duration: 0.8, ease: 'power3.out'
                })
            })
        }

        // Generic reveal elements
        document.querySelectorAll('[data-reveal]').forEach(el => {
            gsap.from(el, {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    scroller: '[data-scroll-container]'
                }
            })
        })
    }

    /* ════════════════════════════════════════════════
       14. ANIMATE COUNTER UTILITY
       ════════════════════════════════════════════════ */
    window.animateCounter = function (el, target, duration, suffix) {
        duration = duration || 2
        suffix = suffix || ''
        const obj = { val: 0 }
        gsap.to(obj, {
            val: target,
            duration: duration,
            ease: 'power4.out',
            onUpdate: () => {
                el.textContent = Math.floor(obj.val).toLocaleString() + suffix
            }
        })
    }

    /* ════════════════════════════════════════════════
       15. CONFETTI UTILITY
       ════════════════════════════════════════════════ */
    window.fireConfetti = function (x, y) {
        const canvas = document.createElement('canvas')
        canvas.className = 'confetti-canvas'
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
        document.body.appendChild(canvas)
        const ctx = canvas.getContext('2d')

        const particles = []
        const colors = ['#00c2d4', '#00e87a', '#f5a623', '#6c35de', '#e8003d', '#f0f4f8']
        for (let i = 0; i < 80; i++) {
            particles.push({
                x: x, y: y,
                vx: (Math.random() - 0.5) * 12,
                vy: (Math.random() - 0.5) * 12 - 4,
                size: Math.random() * 6 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: 1,
                rotation: Math.random() * 360
            })
        }

        let frame = 0
        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            let alive = false
            particles.forEach(p => {
                p.x += p.vx
                p.y += p.vy
                p.vy += 0.3
                p.alpha -= 0.007
                p.rotation += p.vx * 2
                if (p.alpha <= 0) return

                alive = true
                ctx.save()
                ctx.translate(p.x, p.y)
                ctx.rotate(p.rotation * Math.PI / 180)
                ctx.globalAlpha = Math.max(0, p.alpha)
                ctx.fillStyle = p.color
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
                ctx.restore()
            })

            frame++
            if (alive && frame < 180) {
                requestAnimationFrame(draw)
            } else {
                canvas.remove()
            }
        }
        draw()
    }

    /* ════════════════════════════════════════════════
       16. FORM SHAKE UTILITY
       ════════════════════════════════════════════════ */
    window.shakeElement = function (el) {
        gsap.to(el, {
            x: [-8, 8, -6, 6, -4, 4, 0],
            duration: 0.5,
            ease: 'power2.inOut'
        })
    }

    /* ════════════════════════════════════════════════
       INIT
       ════════════════════════════════════════════════ */
    document.addEventListener('DOMContentLoaded', () => {
        // Register GSAP plugins
        if (typeof gsap !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger)
        }

        initCursor()
        initRipples()
        initCardSpotlight()
        initReactiveGradient()
        initPageTransitions()

        const scroll = initLocomotiveScroll()
        initNav()
        initThreeBackground()
        initPageNumbers()
        initButtonPulse()
        initScrollReveals()

        // Loader — only if present
        const loader = document.getElementById('loader')
        if (loader) {
            initLoader()
        } else {
            // No loader on this page, fire ready immediately
            onLoadComplete()
        }
    })
})()
