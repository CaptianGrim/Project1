/* ═══════════════════════════════════════════════════
   NOVA CITY — PARKING MODULE
   Parking lot canvas, fee slider, booking modal
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        initParkingLot()
        initFeeSlider()
    }

    function initParkingLot() {
        const canvas = document.getElementById('parking-canvas')
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        function resize() {
            canvas.width = canvas.clientWidth * 2
            canvas.height = canvas.clientHeight * 2
            ctx.scale(2, 2)
            draw()
        }

        const cw = () => canvas.clientWidth
        const ch = () => canvas.clientHeight

        const rows = 6, cols = 10
        const spots = []

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const type = Math.random()
                let status = 'available'
                if (type > 0.65) status = 'occupied'
                else if (type > 0.55) status = 'ev'
                else if (type > 0.5) status = 'reserved'

                spots.push({ row: r, col: c, status, hovered: false })
            }
        }

        const colors = {
            available: '#00a856',
            occupied: '#d00035',
            ev: '#0097a7',
            reserved: '#e09400'
        }

        function draw() {
            const w = cw(), h = ch()
            ctx.clearRect(0, 0, w, h)

            // Background
            ctx.fillStyle = '#0a0e1a'
            ctx.fillRect(0, 0, w, h)

            // Grid lines
            ctx.strokeStyle = 'rgba(255,255,255,0.04)'
            ctx.lineWidth = 0.5

            const padX = 30, padY = 30
            const spotW = (w - padX * 2) / cols
            const spotH = (h - padY * 2) / rows

            // Draw aisle
            const aisleY = padY + rows / 2 * spotH
            ctx.fillStyle = 'rgba(255,255,255,0.02)'
            ctx.fillRect(padX, aisleY - 4, w - padX * 2, 8)

            // Draw spots
            spots.forEach(spot => {
                const x = padX + spot.col * spotW
                const y = padY + spot.row * spotH
                const margin = 3

                ctx.fillStyle = spot.hovered ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.02)'
                ctx.beginPath()
                ctx.roundRect(x + margin, y + margin, spotW - margin * 2, spotH - margin * 2, 4)
                ctx.fill()

                // Status dot
                const dotRadius = 4
                ctx.beginPath()
                ctx.arc(x + spotW / 2, y + spotH / 2, dotRadius, 0, Math.PI * 2)
                ctx.fillStyle = colors[spot.status]
                ctx.globalAlpha = spot.hovered ? 1 : 0.7
                ctx.fill()
                ctx.globalAlpha = 1

                // Border
                ctx.beginPath()
                ctx.roundRect(x + margin, y + margin, spotW - margin * 2, spotH - margin * 2, 4)
                ctx.strokeStyle = spot.hovered ? 'rgba(0, 151, 167,0.4)' : 'rgba(255,255,255,0.06)'
                ctx.lineWidth = spot.hovered ? 1.5 : 0.5
                ctx.stroke()
            })
        }

        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect()
            const mx = e.clientX - rect.left
            const my = e.clientY - rect.top

            const padX = 30, padY = 30
            const spotW = (cw() - padX * 2) / cols
            const spotH = (ch() - padY * 2) / rows

            let changed = false
            spots.forEach(spot => {
                const x = padX + spot.col * spotW
                const y = padY + spot.row * spotH
                const wasHovered = spot.hovered
                spot.hovered = mx >= x && mx <= x + spotW && my >= y && my <= y + spotH
                if (spot.hovered !== wasHovered) changed = true
            })
            if (changed) draw()
        })

        canvas.addEventListener('click', (e) => {
            const hovered = spots.find(s => s.hovered)
            if (hovered && hovered.status === 'available') {
                showBookingModal(hovered)
            }
        })

        resize()
        window.addEventListener('resize', () => {
            canvas.width = 0
            canvas.height = 0
            ctx.setTransform(1, 0, 0, 1, 0, 0)
            resize()
        })
    }

    function showBookingModal(spot) {
        const backdrop = document.getElementById('booking-modal')
        if (!backdrop) return

        const spotLabel = `Row ${spot.row + 1}, Spot ${spot.col + 1}`
        backdrop.querySelector('.modal-desc').textContent = `Parking spot ${spotLabel} has been reserved for you. Your booking is confirmed.`

        backdrop.classList.add('open')

        // Draw checkmark
        const checkPath = backdrop.querySelector('.modal-check path')
        if (checkPath) {
            checkPath.style.strokeDasharray = '80'
            checkPath.style.strokeDashoffset = '80'
            gsap.to(checkPath, { strokeDashoffset: 0, duration: 0.8, delay: 0.3, ease: 'power2.out' })
        }

        // Update spot status
        spot.status = 'reserved'

        // Close on backdrop click
        const closeHandler = (e) => {
            if (e.target === backdrop) {
                backdrop.classList.remove('open')
                backdrop.removeEventListener('click', closeHandler)
            }
        }
        backdrop.addEventListener('click', closeHandler)
    }

    function initFeeSlider() {
        const track = document.querySelector('.fee-slider-track')
        const fill = document.querySelector('.fee-slider-fill')
        const thumb = document.querySelector('.fee-slider-thumb')
        const amountEl = document.querySelector('.fee-amount')
        const durationEl = document.querySelector('.fee-duration')
        if (!track || !thumb) return

        let isDragging = false
        const maxHours = 12
        const ratePerHour = 2.5

        function update(percent) {
            percent = Math.max(0, Math.min(1, percent))
            fill.style.width = (percent * 100) + '%'
            thumb.style.left = (percent * 100) + '%'

            const hours = Math.max(0.5, Math.round(percent * maxHours * 2) / 2)
            const fee = (hours * ratePerHour).toFixed(2)
            if (amountEl) amountEl.textContent = '$' + fee
            if (durationEl) durationEl.textContent = hours + (hours === 1 ? ' hour' : ' hours')
        }

        function onMove(e) {
            if (!isDragging) return
            const rect = track.getBoundingClientRect()
            const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left
            update(x / rect.width)
        }

        thumb.addEventListener('mousedown', () => { isDragging = true })
        thumb.addEventListener('touchstart', () => { isDragging = true })
        window.addEventListener('mousemove', onMove)
        window.addEventListener('touchmove', onMove)
        window.addEventListener('mouseup', () => { isDragging = false })
        window.addEventListener('touchend', () => { isDragging = false })

        track.addEventListener('click', (e) => {
            const rect = track.getBoundingClientRect()
            update((e.clientX - rect.left) / rect.width)
        })

        update(0.5)
    }
})()
