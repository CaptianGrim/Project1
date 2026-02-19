/* ═══════════════════════════════════════════════════
   NOVA CITY — TRAFFIC MODULE
   Three.js intersection, signal simulator, road grid
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        initTrafficScene()
        initSignalSimulator()
        initRoadGrid()
    }

    /* ════════════════════════════════════════════════
       TRAFFIC SCENE — Three.js bird's-eye intersection
       ════════════════════════════════════════════════ */
    function initTrafficScene() {
        const canvas = document.getElementById('traffic-canvas')
        if (!canvas || typeof THREE === 'undefined') return

        const scene = new THREE.Scene()
        scene.background = new THREE.Color(0xeef0f5)
        scene.fog = new THREE.Fog(0xeef0f5, 15, 30)

        const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
        camera.position.set(6, 10, 6)
        camera.lookAt(0, 0, 0)

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
        renderer.setSize(canvas.clientWidth, canvas.clientHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

        // Lighting
        scene.add(new THREE.AmbientLight(0xb0c0d0, 0.5))

        // Roads
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x1a1d2e, roughness: 0.9 })
        const hRoad = new THREE.Mesh(new THREE.PlaneGeometry(20, 2.5), roadMat)
        hRoad.rotation.x = -Math.PI / 2
        hRoad.position.y = 0.01
        scene.add(hRoad)

        const vRoad = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 20), roadMat)
        vRoad.rotation.x = -Math.PI / 2
        vRoad.position.y = 0.01
        scene.add(vRoad)

        // Lane markings
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x3a3d4e })
        for (let i = -8; i <= 8; i += 2) {
            const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.05), lineMat)
            mark.rotation.x = -Math.PI / 2
            mark.position.set(i, 0.02, 0)
            scene.add(mark)

            const mark2 = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.8), lineMat)
            mark2.rotation.x = -Math.PI / 2
            mark2.position.set(0, 0.02, i)
            scene.add(mark2)
        }

        // Sidewalks
        const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xd8dce5, roughness: 0.95 })
        const sidewalks = [
            { w: 20, d: 3, x: 0, z: 4 }, { w: 20, d: 3, x: 0, z: -4 },
            { w: 3, d: 20, x: 4, z: 0 }, { w: 3, d: 20, x: -4, z: 0 }
        ]
        sidewalks.forEach(s => {
            const sw = new THREE.Mesh(new THREE.BoxGeometry(s.w, 0.1, s.d), sidewalkMat)
            sw.position.set(s.x, 0.05, s.z)
            scene.add(sw)
        })

        // Traffic lights at intersection
        const lightColors = { red: 0xe8003d, amber: 0xe09400, green: 0x00a856 }
        const signalPositions = [
            { x: 1.8, z: 1.8 }, { x: -1.8, z: -1.8 },
            { x: 1.8, z: -1.8 }, { x: -1.8, z: 1.8 }
        ]
        const signals = []

        signalPositions.forEach(pos => {
            const light = new THREE.PointLight(lightColors.red, 1.5, 5)
            light.position.set(pos.x, 1, pos.z)
            scene.add(light)
            signals.push(light)

            // Pole
            const pole = new THREE.Mesh(
                new THREE.CylinderGeometry(0.03, 0.03, 1.5),
                new THREE.MeshStandardMaterial({ color: 0x3a3d4e })
            )
            pole.position.set(pos.x, 0.75, pos.z)
            scene.add(pole)
        })

        // Signal cycle
        let signalPhase = 0
        const phaseColors = [
            { color: lightColors.red, duration: 5000 },
            { color: lightColors.amber, duration: 1500 },
            { color: lightColors.green, duration: 4000 },
            { color: lightColors.amber, duration: 1000 }
        ]

        function cycleSignals() {
            const phase = phaseColors[signalPhase % phaseColors.length]
            signals.forEach(s => {
                gsap.to(s.color, {
                    r: ((phase.color >> 16) & 255) / 255,
                    g: ((phase.color >> 8) & 255) / 255,
                    b: (phase.color & 255) / 255,
                    duration: 0.3
                })
            })
            signalPhase++
            setTimeout(cycleSignals, phase.duration)
        }
        cycleSignals()

        // Cars
        const cars = []
        const carColors = [0x0097a7, 0xe09400, 0xe8003d, 0x5a28b8, 0xf0f4f8]

        for (let i = 0; i < 8; i++) {
            const color = carColors[Math.floor(Math.random() * carColors.length)]
            const car = new THREE.Mesh(
                new THREE.BoxGeometry(0.6, 0.2, 0.3),
                new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.6 })
            )

            const isHorizontal = i < 4
            const lane = isHorizontal ? (i % 2 === 0 ? 0.5 : -0.5) : (i % 2 === 0 ? 0.5 : -0.5)

            car.position.set(
                isHorizontal ? -10 + i * 3 : lane,
                0.15,
                isHorizontal ? lane : -10 + i * 3
            )

            if (!isHorizontal) car.rotation.y = Math.PI / 2

            car.userData = {
                isHorizontal,
                speed: 0.02 + Math.random() * 0.02,
                direction: i % 2 === 0 ? 1 : -1
            }
            cars.push(car)
            scene.add(car)
        }

        let isRendering = true
        document.addEventListener('visibilitychange', () => { isRendering = !document.hidden })

        function animate() {
            requestAnimationFrame(animate)
            if (!isRendering) return

            cars.forEach(car => {
                if (car.userData.isHorizontal) {
                    car.position.x += car.userData.speed * car.userData.direction
                    if (car.position.x > 10) car.position.x = -10
                    if (car.position.x < -10) car.position.x = 10
                } else {
                    car.position.z += car.userData.speed * car.userData.direction
                    if (car.position.z > 10) car.position.z = -10
                    if (car.position.z < -10) car.position.z = 10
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

    /* ════════════════════════════════════════════════
       SIGNAL SIMULATOR — CSS traffic lights + GSAP
       ════════════════════════════════════════════════ */
    function initSignalSimulator() {
        const groups = document.querySelectorAll('.traffic-signal-group')
        if (!groups.length) return

        groups.forEach((group, gi) => {
            const bulbs = group.querySelectorAll('.traffic-bulb')
            const phases = [
                { active: 0, duration: 5 },  // Red
                { active: 1, duration: 1.5 }, // Amber
                { active: 2, duration: 4 },  // Green
                { active: 1, duration: 1 }   // Amber
            ]

            let currentPhase = gi % phases.length // stagger start

            function runPhase() {
                const phase = phases[currentPhase % phases.length]
                bulbs.forEach((b, i) => {
                    if (i === phase.active) {
                        b.classList.add('active')
                    } else {
                        b.classList.remove('active')
                    }
                })
                currentPhase++
                setTimeout(runPhase, phase.duration * 1000)
            }
            runPhase()
        })
    }

    /* ════════════════════════════════════════════════
       ROAD STATUS GRID
       ════════════════════════════════════════════════ */
    function initRoadGrid() {
        const cards = document.querySelectorAll('.road-card')
        if (!cards.length) return

        gsap.from(cards, {
            opacity: 0,
            y: 20,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: cards[0].parentElement,
                start: 'top 80%',
                scroller: '[data-scroll-container]'
            }
        })
    }
})()
