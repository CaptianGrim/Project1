/* ═══════════════════════════════════════════════════
   NOVA CITY — SERVICES MODULE
   Service form, map pin drop, submit animation
   ═══════════════════════════════════════════════════ */

; (function () {
    'use strict'

    window.onNovaReady = function () {
        initBuildingScene()
        initServiceForm()
        initMapPinDrop()
    }

    function initBuildingScene() {
        const facade = document.querySelector('.building-facade')
        if (!facade) return

        // Generate windows
        const rows = 8, cols = 5
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const win = document.createElement('div')
                win.className = 'building-window'
                win.style.left = (15 + c * 35) + 'px'
                win.style.top = (15 + r * 33) + 'px'
                if (Math.random() > 0.5) win.classList.add('lit')
                facade.appendChild(win)
            }
        }

        // Randomly toggle lights
        setInterval(() => {
            const windows = facade.querySelectorAll('.building-window')
            const idx = Math.floor(Math.random() * windows.length)
            windows[idx].classList.toggle('lit')
        }, 2000)
    }

    function initServiceForm() {
        const form = document.getElementById('service-form')
        if (!form) return

        // Float labels
        form.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('focus', () => {
                const label = input.nextElementSibling
                if (label && label.classList.contains('form-label')) {
                    gsap.to(label, { y: -20, scale: 0.75, color: 'var(--cyan)', duration: 0.3, ease: 'power2.out' })
                }
            })

            input.addEventListener('blur', () => {
                const label = input.nextElementSibling
                if (label && label.classList.contains('form-label')) {
                    if (input.value.trim()) {
                        input.classList.add('filled')
                        gsap.to(label, { color: 'var(--off-white)', duration: 0.2 })
                    } else {
                        input.classList.remove('filled')
                        gsap.to(label, { y: 0, scale: 1, color: 'var(--off-white)', duration: 0.3, ease: 'power2.out' })
                    }
                }
            })
        })

        // Submit button morphing
        const submitBtn = document.getElementById('submit-btn')
        if (!submitBtn) return

        submitBtn.addEventListener('click', (e) => {
            e.preventDefault()

            // Validate
            const inputs = form.querySelectorAll('.form-input[required]')
            let valid = true
            inputs.forEach(inp => {
                if (!inp.value.trim()) {
                    valid = false
                    inp.classList.add('error')
                    shakeElement(inp)
                    setTimeout(() => inp.classList.remove('error'), 1000)
                }
            })

            if (!valid) return

            const btnLabel = submitBtn.querySelector('.btn-label')
            const btnSpinner = submitBtn.querySelector('.btn-spinner')
            const btnCheck = submitBtn.querySelector('.btn-check')
            const btnHeight = submitBtn.offsetHeight

            // 1. Fade out label
            gsap.to(btnLabel, { opacity: 0, duration: 0.2 })

            // 2. Morph to circle
            gsap.to(submitBtn, {
                width: btnHeight, borderRadius: '50%', duration: 0.4, ease: 'power3.out',
                onComplete: () => {
                    // 3. Show spinner
                    gsap.to(btnSpinner, { opacity: 1, duration: 0.3 })
                    gsap.to(btnSpinner.querySelector('svg'), {
                        rotation: 720, duration: 1.2, ease: 'none',
                        onComplete: () => {
                            // 4. Hide spinner, show check
                            gsap.to(btnSpinner, { opacity: 0, duration: 0.2 })
                            gsap.to(btnCheck, { opacity: 1, duration: 0.3, delay: 0.1 })

                            // Draw checkmark
                            const checkPath = btnCheck.querySelector('path')
                            if (checkPath) {
                                checkPath.style.strokeDasharray = '30'
                                checkPath.style.strokeDashoffset = '30'
                                gsap.to(checkPath, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.out' })
                            }

                            // 5. Expand back
                            setTimeout(() => {
                                gsap.to(btnCheck, { opacity: 0, duration: 0.2 })
                                gsap.to(submitBtn, {
                                    width: 'auto', borderRadius: '6px', duration: 0.4, ease: 'power3.out',
                                    onComplete: () => {
                                        btnLabel.textContent = 'REQUEST SUBMITTED'
                                        gsap.to(btnLabel, { opacity: 1, duration: 0.3 })

                                        // 6. Flip card to confirmation
                                        const formCard = document.querySelector('.service-form-container')
                                        if (formCard) {
                                            setTimeout(() => {
                                                gsap.to(formCard, {
                                                    rotationY: 90, duration: 0.4, ease: 'power2.in',
                                                    onComplete: () => {
                                                        formCard.innerHTML = `
                              <div style="text-align:center; padding:var(--space-6)">
                                <div style="font-size:3rem; margin-bottom:var(--space-3)">✓</div>
                                <div class="text-xl font-serif" style="margin-bottom:var(--space-2)">Request Submitted</div>
                                <p class="body-text" style="margin:0 auto">Your service request #${Math.floor(1000 + Math.random() * 9000)} has been logged. Estimated resolution time: 4.2 hours.</p>
                              </div>
                            `
                                                        gsap.fromTo(formCard, { rotationY: -90 }, { rotationY: 0, duration: 0.4, ease: 'power2.out' })
                                                    }
                                                })
                                            }, 800)
                                        }
                                    }
                                })
                            }, 800)
                        }
                    })
                }
            })
        })
    }

    function initMapPinDrop() {
        const area = document.querySelector('.map-pin-area')
        if (!area) return

        area.addEventListener('click', (e) => {
            // Remove existing pin
            const existing = area.querySelector('.map-pin')
            if (existing) {
                gsap.to(existing, { opacity: 0, scale: 0, duration: 0.3, onComplete: () => existing.remove() })
            }

            const rect = area.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top

            const pin = document.createElement('div')
            pin.className = 'map-pin'
            pin.innerHTML = '<div class="map-pin-head"></div><div class="map-pin-tail"></div>'
            pin.style.left = x + 'px'
            pin.style.top = y + 'px'
            area.appendChild(pin)

            gsap.from(pin, { y: -30, duration: 0.6, ease: 'bounce.out' })

            // Ripple at pin base
            const ripple = document.createElement('div')
            ripple.className = 'cursor-ripple'
            ripple.style.left = x + 'px'
            ripple.style.top = y + 'px'
            ripple.style.position = 'absolute'
            area.appendChild(ripple)
            gsap.fromTo(ripple, { scale: 0, opacity: 0.6 }, {
                scale: 2, opacity: 0, duration: 0.8, ease: 'power2.out',
                onComplete: () => ripple.remove()
            })
        })
    }
})()
