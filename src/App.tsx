import { useEffect, useRef, useState, useMemo } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Blessing {
  id: string
  name: string
  text: string
  date: string
}

interface RomanticPhoto {
  id: string
  src: string
  title: string
  subtitle: string
  desc: string
}

export default function App() {
  const stageFrameRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [activePhoto, setActivePhoto] = useState<RomanticPhoto | null>(null)
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0)

  const [blessingForm, setBlessingForm] = useState({
    name: '',
    message: ''
  })

  const [blessings, setBlessings] = useState<Blessing[]>([
    {
      id: '1',
      name: 'Ashok & Sunita Verma',
      text: 'May your union be blessed with eternal happiness, laughter, and endless love. Heartiest congratulations to Shreya and Jignesh!',
      date: 'Today'
    },
    {
      id: '2',
      name: 'Ramesh Dikshit & Family',
      text: 'Wishing both of you a wonderful journey as you build your new life together. Blessed to celebrate with you!',
      date: 'Yesterday'
    },
    {
      id: '3',
      name: 'Priyanka & Rohan Mehta',
      text: 'Can not wait to dance at the Sangeet and celebrate this majestic wedding! Lots of love to Shreya and Jignesh!',
      date: '2 days ago'
    }
  ])

  const romanticPhotos: RomanticPhoto[] = [
    {
      id: '1',
      src: '/assets/romantic-1.png',
      title: 'Royal Palace Stroll',
      subtitle: 'Where Every Step Feels Like Magic',
      desc: 'Walking hand in hand through the historic corridors of Jaipur, sharing quiet whispers of forever.'
    },
    {
      id: '2',
      src: '/assets/romantic-2.png',
      title: 'Golden Hour Embrace',
      subtitle: 'Bathed in Sunlight & Love',
      desc: 'As the twilight sun dipped below the horizon, two souls found their sanctuary in each other.'
    },
    {
      id: '3',
      src: '/assets/romantic-3.png',
      title: 'The Mountain Proposal',
      subtitle: 'The Question That Changed Everything',
      desc: 'Surrounded by fairy lights and cold mountain breezes, Jignesh asked Shreya for a lifetime together.'
    },
    {
      id: '4',
      src: '/assets/romantic-4.png',
      title: 'Celebration of Love',
      subtitle: 'Joyful Rhythms & Infinite Laughter',
      desc: 'Dancing beneath a shower of fragrant marigold blossoms with hearts overflowing with gratitude.'
    },
    {
      id: '5',
      src: '/assets/romantic-5.png',
      title: 'Twilight Serenade at Lake Pichola',
      subtitle: 'Reflections of Eternal Devotion',
      desc: 'Gliding peacefully upon calm waters under the moonlit Udaipur sky, dreaming of tomorrow.'
    }
  ]

  const triggerFlowerShowerRef = useRef<(() => void) | null>(null)

  const weddingTargetDate = useMemo(() => new Date('2027-01-02T19:30:00'), [])
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const calcTime = () => {
      const now = new Date()
      const diff = weddingTargetDate.getTime() - now.getTime()
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60)
        })
      }
    }
    calcTime()
    const interval = setInterval(calcTime, 1000)
    return () => clearInterval(interval)
  }, [weddingTargetDate])

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage(null)
    }, 2800)
  }

  const isUserMutedRef = useRef(false)

  // Play music on load & on first user gesture with state synchronization
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handlePlay = () => setIsPlayingAudio(true)
    const handlePause = () => setIsPlayingAudio(false)

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handlePause)

    const tryStart = () => {
      if (isUserMutedRef.current) return
      audio.play().then(() => {
        setIsPlayingAudio(true)
      }).catch(() => {})
    }

    tryStart()

    const handleFirstGesture = () => {
      if (!isUserMutedRef.current) {
        tryStart()
      }
      cleanupGestureListeners()
    }

    const cleanupGestureListeners = () => {
      window.removeEventListener('click', handleFirstGesture)
      window.removeEventListener('scroll', handleFirstGesture)
      window.removeEventListener('touchstart', handleFirstGesture)
      window.removeEventListener('keydown', handleFirstGesture)
    }

    window.addEventListener('click', handleFirstGesture)
    window.addEventListener('scroll', handleFirstGesture)
    window.addEventListener('touchstart', handleFirstGesture)
    window.addEventListener('keydown', handleFirstGesture)

    return () => {
      cleanupGestureListeners()
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handlePause)
    }
  }, [])

  const toggleAudio = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      isUserMutedRef.current = true
      setIsPlayingAudio(false)
      showToast('Music Paused ⏸')
    } else {
      isUserMutedRef.current = false
      audio.play().then(() => {
        setIsPlayingAudio(true)
        showToast('Playing Apna Bana Le 🎵')
      }).catch(() => {
        showToast('Click anywhere to enable music playback')
      })
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.arch-wrapper', { yPercent: 25, scale: 0.88, opacity: 0 })
      gsap.set('#mandalaWrapper', { scale: 0.6, opacity: 0 })
      gsap.set('#lanternLeft', { y: -180, opacity: 0 })
      gsap.set('#lanternRight', { y: -180, opacity: 0 })

      gsap.set('#ganeshaInvocation', { y: 15, opacity: 0 })
      gsap.set('#parentsBride', { y: 20, opacity: 0 })
      gsap.set('#inviteLine', { y: 20, opacity: 0 })
      gsap.set('#brideName', { x: -35, opacity: 0 })
      gsap.set('#connectorAmp', { scale: 0.4, opacity: 0 })
      gsap.set('#groomName', { x: 35, opacity: 0 })
      gsap.set('#parentsGroom', { y: 20, opacity: 0 })
      gsap.set('#filigreeDivider', { scale: 0.5, opacity: 0 })
      gsap.set('#eventLead', { y: 18, opacity: 0 })
      gsap.set('#dateTime', { y: 18, opacity: 0 })
      gsap.set('#venue', { y: 18, opacity: 0 })
      gsap.set('#heroActionButtons', { y: 18, opacity: 0 })

      let currentScrollVelocity = 0

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.scroll-track',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
          onUpdate: (self) => {
            currentScrollVelocity = self.getVelocity() / 300
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${self.progress * 100}%`
            }
          }
        }
      })

      tl.to('#scrollCue', { opacity: 0, duration: 0.08, ease: 'power1.out' }, 0)
        .to('.arch-wrapper', { yPercent: 0, scale: 1, opacity: 1, duration: 0.25, ease: 'power2.out' }, 0)
        .to('#mandalaWrapper', { scale: 1, opacity: 0.12, duration: 0.25, ease: 'power2.out' }, 0)
        .to('.lantern-bokeh', { y: -50, duration: 0.35, ease: 'none' }, 0)

        .to('#lanternLeft', { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }, 0.22)
        .to('#lanternRight', { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }, 0.26)

        .to('#ganeshaInvocation', { y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.40)
        .to('#parentsBride', { y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.45)
        .to('#inviteLine', { y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.48)
        .to('#brideName', { x: 0, opacity: 1, duration: 0.22, ease: 'power2.out' }, 0.52)
        .to('#connectorAmp', { scale: 1, opacity: 1, duration: 0.20, ease: 'back.out(1.5)' }, 0.55)
        .to('#groomName', { x: 0, opacity: 1, duration: 0.22, ease: 'power2.out' }, 0.58)
        .to('#parentsGroom', { y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.62)
        .to('#filigreeDivider', { scale: 1, opacity: 0.75, duration: 0.18, ease: 'power2.out' }, 0.65)

        .to('#eventLead', { y: 0, opacity: 1, duration: 0.15, ease: 'power2.out' }, 0.70)
        .to('#dateTime', { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out' }, 0.75)
        .to('#venue', { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out' }, 0.80)
        .to('#heroActionButtons', { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out' }, 0.84)
        .to('#lanternLeft', { y: -12, duration: 0.30, ease: 'none' }, 0.70)
        .to('#lanternRight', { y: -12, duration: 0.30, ease: 'none' }, 0.70)

      let mouseX = 0
      let mouseY = 0
      let targetTiltX = 0
      let targetTiltY = 0

      const handleMouseMove = (e: MouseEvent) => {
        targetTiltX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2)
        targetTiltY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2)
      }

      window.addEventListener('mousemove', handleMouseMove)

      let tiltAnimId: number
      const updateParallaxTilt = () => {
        mouseX += (targetTiltX - mouseX) * 0.08
        mouseY += (targetTiltY - mouseY) * 0.08

        gsap.set(['#lanternLeft', '#lanternRight'], {
          xPercent: mouseX * 1.4,
          yPercent: mouseY * 1.4,
          overwrite: 'auto'
        })

        gsap.set(['#lanternLeft', '#lanternRight'], {
          xPercent: mouseX * 1.4,
          yPercent: mouseY * 1.4,
          overwrite: 'auto'
        })

        gsap.set('#mandalaWrapper', {
          xPercent: mouseX * 0.6,
          yPercent: mouseY * 0.6,
          overwrite: 'auto'
        })

        tiltAnimId = requestAnimationFrame(updateParallaxTilt)
      }
      updateParallaxTilt()

      // Slow, Serene, Aesthetic Marigold Petal Physics
      const canvas = canvasRef.current
      let petalAnimId: number
      if (canvas) {
        const c = canvas.getContext('2d')
        if (c) {
          const resizeCanvas = () => {
            if (!canvas) return
            canvas.width = window.innerWidth * window.devicePixelRatio
            canvas.height = window.innerHeight * window.devicePixelRatio
            c.resetTransform()
            c.scale(window.devicePixelRatio, window.devicePixelRatio)
          }
          resizeCanvas()
          window.addEventListener('resize', resizeCanvas)

          const petalImages = [new Image(), new Image()]
          petalImages[0].src = '/assets/petal-1.png'
          petalImages[1].src = '/assets/petal-2.png'

          const PETAL_COUNT = 16
          const petals = Array.from({ length: PETAL_COUNT }, (_, i) => ({
            img: petalImages[i % 2],
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: 14 + Math.random() * 14,
            vx: (Math.random() - 0.5) * 0.25,
            vy: 0.28 + Math.random() * 0.35, // Very slow, gentle drift
            rotation: Math.random() * 360,
            vRot: (Math.random() - 0.5) * 0.5,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.008 + Math.random() * 0.012,
            opacity: 0.65 + Math.random() * 0.3
          }))

          triggerFlowerShowerRef.current = () => {
            petals.forEach((p) => {
              p.y = -Math.random() * 200
              p.x = Math.random() * window.innerWidth
              p.vy = 1.2 + Math.random() * 1.5
              p.size = 20 + Math.random() * 14
              p.opacity = 1
            })
            showToast('🌸 Auspicious Marigold Petal Shower!')
          }

          const renderPetals = () => {
            const w = window.innerWidth
            const h = window.innerHeight

            c.clearRect(0, 0, w, h)

            const boost = Math.min(1.2, Math.abs(currentScrollVelocity) * 0.25)
            currentScrollVelocity *= 0.95

            petals.forEach((p) => {
              p.swayPhase += p.swaySpeed
              const swayX = Math.sin(p.swayPhase) * 0.45

              p.x += p.vx + swayX
              p.y += p.vy + boost
              p.rotation += p.vRot

              if (p.y > h + 30) {
                p.y = -30
                p.x = Math.random() * w
              }
              if (p.x < -30) p.x = w + 20
              if (p.x > w + 30) p.x = -20

              c.save()
              c.translate(p.x, p.y)
              c.rotate((p.rotation * Math.PI) / 180)
              c.globalAlpha = p.opacity

              if (p.img.complete && p.img.naturalWidth > 0) {
                c.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size)
              }
              c.restore()
            })

            petalAnimId = requestAnimationFrame(renderPetals)
          }

          renderPetals()
        }
      }

      ScrollTrigger.create({
        trigger: '#moments',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const count = 5
          const idx = Math.min(Math.floor(self.progress * count), count - 1)
          setActiveGalleryIndex(idx)
        }
      })

      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        cancelAnimationFrame(tiltAnimId)
        cancelAnimationFrame(petalAnimId)
      }
    })

    return () => ctx.revert()
  }, [])

  const handleBlessingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (blessingForm.name.trim() && blessingForm.message.trim()) {
      const newBlessing: Blessing = {
        id: Date.now().toString(),
        name: blessingForm.name.trim(),
        text: blessingForm.message.trim(),
        date: 'Just now'
      }
      setBlessings([newBlessing, ...blessings])
      setBlessingForm({ name: '', message: '' })
      if (triggerFlowerShowerRef.current) {
        triggerFlowerShowerRef.current()
      }
      showToast('Thank you for your blessings!')
    }
  }

  const copyAddress = () => {
    navigator.clipboard.writeText('The Grand Heritage Palace, 123 Royal Palms Avenue, Jaipur, Rajasthan 302001')
    showToast('Address copied to clipboard!')
  }

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Wedding of Shreya & Jignesh')}&dates=20270102T140000Z/20270102T170000Z&details=${encodeURIComponent('Wedding ceremony of Shreya and Jignesh. We warmly invite you to join us on our special day!')}&location=${encodeURIComponent('The Grand Heritage Palace, 123 Royal Palms Avenue, Jaipur')}`

  return (
    <>
      <audio ref={audioRef} src="/assets/bollywood-love-song.mp3" loop preload="auto" />

      <div className="scroll-progress-bar" ref={progressBarRef}></div>

      {toastMessage && (
        <div className="toast-msg">{toastMessage}</div>
      )}

      {/* Top Floating Navigation */}
      <nav className="top-nav">
        <a href="#invitation" className="nav-link">Invitation</a>
        <a href="#moments" className="nav-link">Moments</a>
        <a href="#countdown" className="nav-link">Countdown</a>
        <a href="#events" className="nav-link">Events</a>
        <a href="#story" className="nav-link">Our Story</a>
        <a href="#venue" className="nav-link">Venue</a>
        <a href="#blessings" className="nav-link">Blessings</a>
      </nav>

      {/* Floating Action Buttons */}
      <div className="floating-actions">
        {/* Real Music Player Pill */}
        <div className="music-player-pill" onClick={toggleAudio} title={isPlayingAudio ? 'Click to Pause Music' : 'Click to Play Music'}>
          <div className={`music-disc-icon ${isPlayingAudio ? 'spinning' : ''}`}>
            {isPlayingAudio ? '🎵' : '🔇'}
          </div>
          <div className="music-info">
            <span className="music-title">
              {isPlayingAudio ? 'Apna Bana Le' : 'Play Music'}
              {isPlayingAudio && (
                <span className="eq-bars">
                  <span className="eq-bar"></span>
                  <span className="eq-bar"></span>
                  <span className="eq-bar"></span>
                </span>
              )}
            </span>
            <span className="music-sub">Arijit Singh • Bhediya</span>
          </div>
        </div>

        <button
          className="float-btn"
          onClick={() => {
            if (triggerFlowerShowerRef.current) {
              triggerFlowerShowerRef.current()
            }
          }}
          title="Shower Marigold Flowers (Phoolon ki Barish)"
          aria-label="Shower Marigold Flowers"
        >
          🌸
        </button>
      </div>

      {/* =========================================================
          SECTION 1: HERO SCROLL-DRIVEN ARCH & INVITATION (Clean & Spacious)
          ========================================================= */}
      <div className="scroll-track" id="invitation">
        <div className="pinned-stage">
          <div className="stage-frame" id="stageFrame" ref={stageFrameRef}>

            <div className="layer layer-bokeh" id="layerBokeh">
              <img src="/assets/lantern-bokeh.png" alt="" className="lantern-bokeh" />
            </div>

            <div className="layer layer-arch" id="layerArch">
              <div className="arch-wrapper">
                <img src="/assets/mughal-arch.svg" alt="" className="arch-svg" />
              </div>
            </div>

            <div className="layer layer-mandala" id="layerMandala">
              <div className="mandala-wrapper" id="mandalaWrapper">
                <img src="/assets/mandala-watermark.svg" alt="" className="mandala-svg" />
              </div>
            </div>

            {/* Polished Pandal Interior with Consistent Fixed Pixel-Based Top Padding */}
            <div className="layer layer-typography" id="layerTypography">
              <div className="typography-container">
                <div className="typo-block ganesha-invocation pt-20" id="ganeshaInvocation">
                  <img src="/assets/ganesha.svg" alt="Lord Ganesha" className="ganesha-icon" />
                  <span className="ganesha-shloka">|| Shree Ganeshay Namah ||</span>
                </div>

                <div className="typo-block parents-bride" id="parentsBride">
                  <span>Mr Manish Verma</span>
                  <span>&amp; Mrs Pooja Verma</span>
                </div>

                <div className="typo-block invite-line" id="inviteLine">
                  <span>cordially invite you to the wedding of their</span>
                  <span className="daughter-word">daughter</span>
                </div>

                <div className="typo-block couple-hero" id="coupleHero">
                  <h1 className="couple-name bride-name" id="brideName">Shreya</h1>
                  <div className="connector-amp" id="connectorAmp">&amp;</div>
                  <h1 className="couple-name groom-name" id="groomName">Jignesh</h1>
                </div>

                <div className="typo-block parents-groom" id="parentsGroom">
                  <span className="son-of-word">son of</span>
                  <span>Mr Rajnish Dikshit</span>
                  <span>&amp; Mrs Mayuri Dikshit</span>
                </div>

                <div className="filigree-divider-wrap" id="filigreeDivider">
                  <img src="/assets/filigree-divider.svg" alt="" />
                </div>

                <div className="typo-block event-lead" id="eventLead">
                  <span>which will be conducted on</span>
                </div>

                <div className="typo-block date-time" id="dateTime">
                  <strong className="date-text">Tuesday, January 2</strong>
                  <span className="time-text">7:30 pm onwards</span>
                </div>

                <div className="typo-block venue" id="venue">
                  <span className="at-word">at</span>
                  <span>The Grand Heritage Palace</span>
                  <span>123 anywhere st, any city, st 12345</span>
                </div>

                <div className="hero-action-buttons" id="heroActionButtons">
                  <a
                    className="btn-primary hero-cta-btn"
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Add to Calendar
                  </a>
                </div>
              </div>
            </div>

            <div className="layer layer-lanterns" id="layerLanterns">
              <div className="lantern-pendant lantern-left" id="lanternLeft">
                <div className="lantern-glow"></div>
                <img src="/assets/lantern-left.png" alt="" />
              </div>
              <div className="lantern-pendant lantern-right" id="lanternRight">
                <div className="lantern-glow"></div>
                <img src="/assets/lantern-right.png" alt="" />
              </div>
            </div>

            <div className="layer layer-canvas">
              <canvas id="petalCanvas" ref={canvasRef}></canvas>
            </div>

            <div className="layer layer-cue" id="scrollCue">
              <div className="cue-content">
                <span className="cue-text">Scroll to Open</span>
                <div className="cue-arrow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          SECTION: STICKY CINEMATIC 3D PHOTO GALLERY
          ========================================================= */}
      <div className="sticky-gallery-track" id="moments">
        <div className="sticky-gallery-viewport">
          {/* Full-Screen Blurred Background (Active Photo stretched to 100vw x 100vh) */}
          <div className="sticky-gallery-bg-layer">
            {romanticPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className={`sticky-gallery-bg-slide ${index === activeGalleryIndex ? 'active' : ''}`}
              >
                <img
                  src={photo.src}
                  alt=""
                  className="sticky-gallery-bg-img"
                  loading="eager"
                />
              </div>
            ))}
            <div className="sticky-gallery-bg-vignette" />
          </div>

          {/* Minimal Floating Gallery Header */}
          <div className="sticky-gallery-header">
            <span className="sticky-gallery-tag">Moments of Forever</span>
            <div className="sticky-gallery-indicators">
              {romanticPhotos.map((_, idx) => (
                <span
                  key={idx}
                  className={`sticky-gallery-pip ${idx === activeGalleryIndex ? 'active' : ''}`}
                />
              ))}
            </div>
          </div>

          {/* Floating 3D Foreground Images (Crystal Clear, Natural Aspect Ratio, Floating in Space) */}
          <div className="sticky-gallery-fg-layer">
            {romanticPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className={`sticky-gallery-fg-slide ${index === activeGalleryIndex ? 'active' : ''}`}
                onClick={() => setActivePhoto(photo)}
                title="Click to view full photo"
              >
                <div className="floating-3d-image-frame">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="floating-foreground-img"
                    loading="eager"
                  />
                </div>

                <div className="floating-photo-info">
                  <span className="floating-photo-counter">0{index + 1} / 0{romanticPhotos.length}</span>
                  <h3 className="floating-photo-title">{photo.title}</h3>
                  <p className="floating-photo-sub">{photo.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          SECTION 2: AUSPICIOUS COUNTDOWN
          ========================================================= */}
      <section className="section-wrapper" id="countdown">
        <div className="section-header">
          <span className="section-subtitle">Countdown to Forever</span>
          <h2 className="section-title">The Auspicious Muhurat</h2>
          <img src="/assets/filigree-divider.svg" alt="" className="section-divider" />
        </div>

        <div className="countdown-container">
          <div className="countdown-box">
            <div className="countdown-val">{timeLeft.days}</div>
            <span className="countdown-label">Days</span>
          </div>
          <div className="countdown-box">
            <div className="countdown-val">{timeLeft.hours}</div>
            <span className="countdown-label">Hours</span>
          </div>
          <div className="countdown-box">
            <div className="countdown-val">{timeLeft.minutes}</div>
            <span className="countdown-label">Minutes</span>
          </div>
          <div className="countdown-box">
            <div className="countdown-val">{timeLeft.seconds}</div>
            <span className="countdown-label">Seconds</span>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: WEDDING FUNCTIONS & ITINERARY
          ========================================================= */}
      <section className="section-wrapper" id="events">
        <div className="section-header">
          <span className="section-subtitle">Celebrations &amp; Ceremonies</span>
          <h2 className="section-title">Wedding Itinerary</h2>
          <img src="/assets/filigree-divider.svg" alt="" className="section-divider" />
        </div>

        <div className="events-grid">
          {/* Haldi */}
          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/haldi.svg" alt="Haldi" />
            </div>
            <h3 className="event-name">Haldi Rasam</h3>
            <div className="event-datetime">2 January (Tuesday)</div>
            <div className="event-time">Time : 5:30 PM</div>
            <p className="event-desc">
              Drenched in fragrant turmeric paste, golden marigold petals, and blessings of prosperity and radiance.
            </p>
            <div className="event-meta">
              <span>Courtyard Gardens</span>
              <span className="event-attire">Yellow &amp; Marigold</span>
            </div>
          </div>

          {/* Mehendi & Sangeet */}
          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/music.svg" alt="Mehendi & Sangeet" />
            </div>
            <h3 className="event-name">Mehendi &amp; Sangeet</h3>
            <div className="event-datetime">1 January (Monday)</div>
            <div className="event-time">time 6:30 PM</div>
            <p className="event-desc">
              Intricate henna art, scintillating musical performances, dholak beats, and lively dancing under the stars.
            </p>
            <div className="event-meta">
              <span>Royal Banquet Lawn</span>
              <span className="event-attire">Indo-Western Glam</span>
            </div>
          </div>

          {/* Baraat & Milni */}
          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/kalash.svg" alt="Baraat" />
            </div>
            <h3 className="event-name">Baraat &amp; Swagat</h3>
            <div className="event-datetime">2 January (Tuesday)</div>
            <div className="event-time">Time : 5:30 PM</div>
            <p className="event-desc">
              The grand groom procession with joyous dhol rhythms, followed by the auspicious Milni garland greeting.
            </p>
            <div className="event-meta">
              <span>Palace Gateway</span>
              <span className="event-attire">Traditional Ethnic</span>
            </div>
          </div>

          {/* Pheras / Varmala */}
          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/pheras.svg" alt="Pheras" />
            </div>
            <h3 className="event-name">Shubh Vivah (Pheras)</h3>
            <div className="event-datetime">2 January (Tuesday)</div>
            <div className="event-time">Time : 5:30 PM</div>
            <p className="event-desc">
              The sacred Seven Vows (Saat Pheras) around the divine fire, solemnized with Vedic chants and varmala.
            </p>
            <div className="event-meta">
              <span>Mandap Amphitheatre</span>
              <span className="event-attire">Royal Traditional</span>
            </div>
          </div>

          {/* Dinner & Reception */}
          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/rings.svg" alt="Reception" />
            </div>
            <h3 className="event-name">Reception &amp; Dinner</h3>
            <div className="event-datetime">2 January (Tuesday)</div>
            <div className="event-time">Time : 5:30 PM</div>
            <p className="event-desc">
              A lavish multi-course royal banquet to honor the newlyweds, surrounded by heartfelt congratulations.
            </p>
            <div className="event-meta">
              <span>Grand Heritage Ballroom</span>
              <span className="event-attire">Formal Elegance</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: OUR STORY
          ========================================================= */}
      <section className="section-wrapper" id="story">
        <div className="section-header">
          <span className="section-subtitle">A Tale of Two Hearts</span>
          <h2 className="section-title">Our Journey</h2>
          <img src="/assets/filigree-divider.svg" alt="" className="section-divider" />
        </div>

        <div className="story-timeline">
          <div className="story-card">
            <div className="story-year">2021</div>
            <div className="story-content">
              <h4>Where Coffee Met Destiny</h4>
              <p>
                A chance introduction on a golden autumn afternoon turned into a four-hour conversation about art, travel dreams, and classical poetry. We knew right then that something special had begun.
              </p>
            </div>
          </div>

          <div className="story-card">
            <div className="story-year">2024</div>
            <div className="story-content">
              <h4>The Mountain Proposal</h4>
              <p>
                Surrounded by snow-capped peaks in Udaipur and warm flickering oil lamps, Jignesh asked the question that made both their hearts sing. With tears of pure joy, Shreya said yes!
              </p>
            </div>
          </div>

          <div className="story-card">
            <div className="story-year">2027</div>
            <div className="story-content">
              <h4>Two Families, One Celebration</h4>
              <p>
                Today, as we step into this sacred chapter with our families and beloved friends, we are thrilled to share our joy, love, and future with each of you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: VENUE & DIRECTIONS
          ========================================================= */}
      <section className="section-wrapper" id="venue">
        <div className="section-header">
          <span className="section-subtitle">Join Us At</span>
          <h2 className="section-title">Venue &amp; Directions</h2>
          <img src="/assets/filigree-divider.svg" alt="" className="section-divider" />
        </div>

        <div className="venue-container">
          <div className="venue-card">
            <h3>The Grand Heritage Palace</h3>
            <div className="venue-address">
              123 anywhere st, any city, st 12345<br />
              (Near Royal Gardens Lakefront)
            </div>
            <div className="venue-actions">
              <a
                className="btn-primary"
                href="https://maps.google.com/?q=The+Grand+Heritage+Palace+123+Anywhere+St"
                target="_blank"
                rel="noopener noreferrer"
              >
                📍 Open in Google Maps
              </a>
              <button className="btn-secondary" onClick={copyAddress}>
                📋 Copy Address
              </button>
            </div>
          </div>

          <div className="venue-map-preview">
            <h4>Palace Location Preview</h4>
            <div className="map-placeholder">
              <span style={{ fontSize: '32px' }}>🏰</span>
              <strong>The Grand Heritage Palace</strong>
              <small>Complimentary valet parking available</small>
            </div>
            <p style={{ fontSize: '14.5px', fontStyle: 'italic', color: '#6C584C' }}>
              Airport: 25 mins drive • Railway Station: 15 mins drive
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6: GUEST BLESSINGS WALL
          ========================================================= */}
      <section className="section-wrapper" id="blessings">
        <div className="section-header">
          <span className="section-subtitle">Shower Your Love</span>
          <h2 className="section-title">Blessings &amp; Wishes</h2>
          <img src="/assets/filigree-divider.svg" alt="" className="section-divider" />
        </div>

        <div className="blessings-section">
          <div className="blessings-form-card">
            <h4>Leave a Blessing for the Couple</h4>
            <p>Your loving thoughts and prayers make this celebration truly auspicious.</p>
            <form onSubmit={handleBlessingSubmit}>
              <input
                type="text"
                className="blessing-form-input"
                placeholder="Your Name (e.g. Uncle Ramesh / Meera)"
                value={blessingForm.name}
                onChange={(e) => setBlessingForm({ ...blessingForm, name: e.target.value })}
                required
              />
              <textarea
                className="blessing-form-input"
                rows={4}
                placeholder="Write your blessings and wishes for Shreya & Jignesh..."
                value={blessingForm.message}
                onChange={(e) => setBlessingForm({ ...blessingForm, message: e.target.value })}
                required
                style={{ resize: 'vertical' }}
              />
              <button type="submit" className="blessing-btn-submit">
                Post Blessing &amp; Shower Flowers 🌸
              </button>
            </form>
          </div>

          <div className="blessings-list">
            {blessings.map((b) => (
              <div key={b.id} className="blessing-item">
                <div className="blessing-author">
                  <span>{b.name}</span>
                  <span className="blessing-date">{b.date}</span>
                </div>
                <div className="blessing-text">"{b.text}"</div>
              </div>
            ))}
          </div>
        </div>

        {/* Family Greeting */}
        <div className="hosts-card">
          <h3>With Best Compliments From</h3>
          <p>The Verma &amp; Dikshit Families</p>
          <div className="hosts-names">
            <div className="host-column">
              <h5>Verma Family</h5>
              <span>Grandparents: Smt &amp; Shri S. P. Verma</span>
              <span>Brothers, Sisters &amp; Extended Family</span>
            </div>
            <div className="host-column">
              <h5>Dikshit Family</h5>
              <span>Grandparents: Smt &amp; Shri K. L. Dikshit</span>
              <span>Brothers, Sisters &amp; Extended Family</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          LIGHTBOX MODAL FOR ROMANTIC PHOTOS
          ========================================================= */}
      {activePhoto && (
        <div className="lightbox-backdrop" onClick={() => setActivePhoto(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Close">
              &times;
            </button>
            <img src={activePhoto.src} alt={activePhoto.title} className="lightbox-img" />
            <h3 className="lightbox-title">{activePhoto.title}</h3>
            <p className="lightbox-desc">{activePhoto.desc}</p>
          </div>
        </div>
      )}
    </>
  )
}
