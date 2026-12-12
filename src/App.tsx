import { useEffect, useRef, useState, useMemo } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

interface RomanticPhoto {
  id: string
  src: string
  bgSrc: string
  title: string
  subtitle: string
  desc: string
}

const ROMANTIC_PHOTOS: RomanticPhoto[] = [
  {
    id: '1',
    src: '/images/1.webp',
    bgSrc: '/images/1-blur.webp',
    title: 'A Walk to Remember',
    subtitle: 'Some Moments Feel Like a Dream',
    desc: 'Wandering through beautiful streets, sharing smiles, little conversations, and the kind of moments that make everything feel special.'
  },
  {
    id: '2',
    src: '/images/2.webp',
    bgSrc: '/images/2-blur.webp',
    title: 'Under the Golden Sky',
    subtitle: 'A Little Sunshine, A Lot of Happiness',
    desc: 'With the warmth of the evening sun and a beautiful view, even the simplest moments become memories worth keeping.'
  },
  {
    id: '3',
    src: '/images/3.webp',
    bgSrc: '/images/3-blur.webp',
    title: 'A Moment Close to Heart',
    subtitle: 'Where Words Are Never Needed',
    desc: 'A beautiful moment surrounded by nature, gentle smiles, and the comfort of simply being together.'
  },
  {
    id: '4',
    src: '/images/4.webp',
    bgSrc: '/images/4-blur.webp',
    title: 'Happiness in Every Frame',
    subtitle: 'A Celebration of Little Things',
    desc: 'Among flowers, music, and cheerful faces, every laugh becomes a memory and every moment brings a little more joy.'
  },
  {
    id: '5',
    src: '/images/5.webp',
    bgSrc: '/images/5-blur.webp',
    title: 'Love by the Lakeside',
    subtitle: 'Beautiful Views, Beautiful Company',
    desc: 'A peaceful evening by the water, sharing quiet smiles and enjoying the beauty of a moment that feels truly special.'
  }
]

interface Song {
  id: string
  title: string
  artist: string
  subtitle: string
  label: string
  poster: string
  audioSrc: string
}

const PLAYLIST: Song[] = [
  {
    id: 'song-1',
    title: 'Apna Bana Le',
    artist: 'Arijit Singh & Sachin-Jigar',
    subtitle: 'Soulful declaration of eternal love & sacred union',
    label: 'Our Special Song',
    poster: '/assets/romantic-1.png',
    audioSrc: '/assets/bollywood-love-song.mp3'
  },
  {
    id: 'song-2',
    title: 'Raataan Lambiyan',
    artist: 'Jubin Nautiyal & Asees Kaur',
    subtitle: 'Nights of timeless romance and tender longing',
    label: "Groom's Favourite",
    poster: '/assets/romantic-2.png',
    audioSrc: '/assets/raataan-lambiyan.mp3'
  },
  {
    id: 'song-3',
    title: 'Mangal Shehnai & Sitar',
    artist: 'Royal Wedding Ensemble',
    subtitle: 'Auspicious classical melodies welcoming the divine moments',
    label: "Bride's Favourite",
    poster: '/assets/romantic-3.png',
    audioSrc: '/assets/wedding-shehnai.mp3'
  },
  {
    id: 'song-4',
    title: 'Kesariya Prem Dhun',
    artist: 'Arijit Singh & Pritam',
    subtitle: 'Warm golden symphony celebrating two souls becoming one',
    label: "Both's Favourite",
    poster: '/assets/romantic-4.png',
    audioSrc: '/assets/kesariya-love-tune.mp3'
  }
]

export default function App() {
  const stageFrameRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [activePhoto, setActivePhoto] = useState<RomanticPhoto | null>(null)
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0)
  const activeGalleryIdxRef = useRef(0)

  const romanticPhotos = ROMANTIC_PHOTOS

  const triggerFlowerShowerRef = useRef<(() => void) | null>(null)

  const weddingTargetDate = useMemo(() => new Date('2027-01-04T19:30:00'), [])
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
  const shouldResumeAudioRef = useRef(false)

  const [currentSongIndex, setCurrentSongIndex] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.85)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlayerModalOpen, setIsPlayerModalOpen] = useState(false)

  const currentSong = PLAYLIST[currentSongIndex]

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00'
    const m = Math.floor(secs / 60)
    const s = Math.floor(secs % 60)
    return `${m}:${s < 10 ? '0' : ''}${s}`
  }

  const playSong = (index: number) => {
    const audio = audioRef.current
    if (!audio) return
    setCurrentSongIndex(index)
    audio.src = PLAYLIST[index].audioSrc
    audio.currentTime = 0
    isUserMutedRef.current = false
    shouldResumeAudioRef.current = false
    audio.play().then(() => {
      setIsPlayingAudio(true)
      showToast(`Playing ${PLAYLIST[index].title} 🎵`)
    }).catch(() => { })
  }

  const playNextSong = () => {
    setCurrentSongIndex((prev) => {
      const next = (prev + 1) % PLAYLIST.length
      const audio = audioRef.current
      if (audio) {
        audio.src = PLAYLIST[next].audioSrc
        audio.currentTime = 0
        audio.play().then(() => {
          setIsPlayingAudio(true)
          showToast(`Playing ${PLAYLIST[next].title} 🎵`)
        }).catch(() => { })
      }
      return next
    })
  }

  const playPrevSong = () => {
    const audio = audioRef.current
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      return
    }
    setCurrentSongIndex((prev) => {
      const next = (prev - 1 + PLAYLIST.length) % PLAYLIST.length
      const audio = audioRef.current
      if (audio) {
        audio.src = PLAYLIST[next].audioSrc
        audio.currentTime = 0
        audio.play().then(() => {
          setIsPlayingAudio(true)
          showToast(`Playing ${PLAYLIST[next].title} 🎵`)
        }).catch(() => { })
      }
      return next
    })
  }

  const handleSeek = (time: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = time
    setCurrentTime(time)
  }

  const handleVolumeChange = (val: number) => {
    const audio = audioRef.current
    setVolume(val)
    if (audio) audio.volume = val
    if (val === 0) setIsMuted(true)
    else setIsMuted(false)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (isMuted) {
      setIsMuted(false)
      const restored = volume > 0 ? volume : 0.85
      setVolume(restored)
      if (audio) audio.volume = restored
    } else {
      setIsMuted(true)
      if (audio) audio.volume = 0
    }
  }

  // Play music on load & on first user gesture with state synchronization
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handlePlay = () => setIsPlayingAudio(true)
    const handlePause = () => setIsPlayingAudio(false)
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleLoadedMetadata = () => setDuration(audio.duration || 0)
    const handleDurationChange = () => setDuration(audio.duration || 0)
    const handleEnded = () => playNextSong()

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('durationchange', handleDurationChange)

    const tryStart = () => {
      if (isUserMutedRef.current || document.visibilityState !== 'visible') return
      audio.play().then(() => {
        setIsPlayingAudio(true)
      }).catch(() => { })
    }

    const pauseForInactivePage = () => {
      if (!audio.paused) {
        shouldResumeAudioRef.current = true
        audio.pause()
      }
    }

    const resumeForActivePage = () => {
      if (
        document.visibilityState !== 'visible' ||
        !shouldResumeAudioRef.current ||
        isUserMutedRef.current
      ) return

      shouldResumeAudioRef.current = false
      audio.play().catch(() => { })
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        pauseForInactivePage()
      } else {
        resumeForActivePage()
      }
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
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('blur', pauseForInactivePage)
    window.addEventListener('focus', resumeForActivePage)

    return () => {
      cleanupGestureListeners()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('blur', pauseForInactivePage)
      window.removeEventListener('focus', resumeForActivePage)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('durationchange', handleDurationChange)
    }
  }, [currentSongIndex])

  const heroVisibleRef = useRef(true)

  useEffect(() => {
    const video = document.querySelector('.hero-bg-video') as HTMLVideoElement | null
    const heroTrack = document.getElementById('invitation')
    if (video) {
      video.play().catch(() => { })
    }

    const preloaded: HTMLImageElement[] = []
    ROMANTIC_PHOTOS.forEach((photo) => {
      const fg = new Image()
      fg.src = photo.src
      if (typeof fg.decode === 'function') {
        fg.decode().catch(() => { })
      }
      const bg = new Image()
      bg.src = photo.bgSrc
      if (typeof bg.decode === 'function') {
        bg.decode().catch(() => { })
      }
      preloaded.push(fg, bg)
    })

    let observer: IntersectionObserver | null = null
    if (heroTrack && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            heroVisibleRef.current = entry.isIntersecting
            if (video) {
              if (entry.isIntersecting) {
                video.play().catch(() => { })
              } else {
                video.pause()
              }
            }
          })
        },
        { threshold: 0.01 }
      )
      observer.observe(heroTrack)
    }

    return () => {
      if (observer) observer.disconnect()
      preloaded.length = 0
    }
  }, [])

  const toggleAudio = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      isUserMutedRef.current = true
      shouldResumeAudioRef.current = false
      setIsPlayingAudio(false)
      showToast('Music Paused ⏸')
    } else {
      isUserMutedRef.current = false
      shouldResumeAudioRef.current = false
      audio.play().then(() => {
        setIsPlayingAudio(true)
        showToast(`Playing ${currentSong.title} 🎵`)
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
          scrub: 0.6,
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
        if (heroVisibleRef.current && (Math.abs(targetTiltX - mouseX) > 0.001 || Math.abs(targetTiltY - mouseY) > 0.001)) {
          mouseX += (targetTiltX - mouseX) * 0.08
          mouseY += (targetTiltY - mouseY) * 0.08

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
        }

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
            if (heroVisibleRef.current && !document.hidden) {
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
            }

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
          const count = ROMANTIC_PHOTOS.length
          const idx = Math.min(Math.floor(self.progress * count), count - 1)
          if (idx !== activeGalleryIdxRef.current) {
            activeGalleryIdxRef.current = idx
            setActiveGalleryIndex(idx)
          }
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

  const scrollToGallerySlide = (targetIdx: number) => {
    const track = document.getElementById('moments')
    if (!track) return
    const clamped = Math.max(0, Math.min(ROMANTIC_PHOTOS.length - 1, targetIdx))
    const trackTop = track.offsetTop
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight)
    const targetProgress = (clamped + 0.15) / ROMANTIC_PHOTOS.length
    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: 'smooth'
    })
  }

  const copyAddress = () => {
    navigator.clipboard.writeText('Greenland Resort, Palsana-Baleshwar Rd, next to Sanskar Vidhya Sankul, Kadodara, Baleshwar, Gujarat 394317')
    showToast('Address copied to clipboard!')
  }

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Wedding of Jignesh (Avinash) & Shreya (Palak)')}&dates=20270104T134500Z/20270104T171500Z&details=${encodeURIComponent('Auspicious Shubh Vivah (Goraj Muhurat) of Jignesh (Avinash), son of Smt. Ushabai & Shri. Gyaneshwar Ramsingh Patil, and Shreya (Palak), daughter of Smt. Sharda & Shri. Ravindra Mahadeorao Dhengekar.')}&location=${encodeURIComponent('Greenland Resort, Palsana-Baleshwar Rd, next to Sanskar Vidhya Sankul, Kadodara, Baleshwar, Gujarat 394317')}`

  return (
    <>
      <audio
        ref={audioRef}
        src={currentSong.audioSrc}
        preload="auto"
      />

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
        <a href="#family" className="nav-link">Family</a>
      </nav>

      {/* Floating Action Buttons */}
      <div className="floating-actions">
        {/* Real Interactive Music Player Pill */}
        <div
          className="music-player-pill"
          onClick={() => setIsPlayerModalOpen(true)}
          title="Click to Open Wedding Music Player & Playlist"
        >
          <div
            className={`music-disc-icon ${isPlayingAudio ? 'spinning' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              toggleAudio()
            }}
            title={isPlayingAudio ? 'Click to Pause' : 'Click to Play'}
          >
            {isPlayingAudio ? '🎵' : '🔇'}
          </div>
          <div className="music-info">
            <span className="music-title">
              {currentSong.title}
              {isPlayingAudio && (
                <span className="eq-bars">
                  <span className="eq-bar"></span>
                  <span className="eq-bar"></span>
                  <span className="eq-bar"></span>
                </span>
              )}
            </span>
            <span className="music-sub">{currentSong.artist}</span>
          </div>
          <span className="music-pill-badge">{currentSong.label}</span>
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

      {/* Full-Featured Royal Music Player Modal */}
      {isPlayerModalOpen && (
        <div className="music-modal-backdrop" onClick={() => setIsPlayerModalOpen(false)}>
          <div
            className="music-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Royal Wedding Music Player"
          >
            <button
              className="music-modal-close"
              onClick={() => setIsPlayerModalOpen(false)}
              aria-label="Close Music Player"
              title="Close Player"
            >
              ✕
            </button>

            <div className="music-modal-header">
              <span className="music-modal-tagline">✦ Royal Wedding Playlist ✦</span>
              <h2 className="music-modal-heading">Melodies of Love</h2>
            </div>

            <div className="music-modal-body">
              {/* Album Artwork Poster with Favourite Badge */}
              <div className="music-poster-section">
                <div className="music-poster-wrapper">
                  <div className="music-favourite-badge">
                    <span className="badge-sparkle">✨</span>
                    <span className="badge-text">{currentSong.label}</span>
                    <span className="badge-sparkle">✨</span>
                  </div>

                  <img
                    src={currentSong.poster}
                    alt={currentSong.title}
                    className={`music-poster-img ${isPlayingAudio ? 'playing-pulse' : ''}`}
                  />
                  <div className="music-poster-glow"></div>
                </div>
              </div>

              {/* Song Details & Controls */}
              <div className="music-details-section">
                <div className="music-status-row">
                  <span className={`music-status-pill ${isPlayingAudio ? 'is-playing' : ''}`}>
                    <span className={`status-dot ${isPlayingAudio ? 'pulse' : ''}`}></span>
                    {isPlayingAudio ? 'Now Playing' : 'Paused'}
                  </span>
                  <span className="music-track-indicator">
                    Track {currentSongIndex + 1} of {PLAYLIST.length}
                  </span>
                </div>

                <div className="music-meta">
                  <h3 className="music-song-title">{currentSong.title}</h3>
                  <p className="music-song-artist">{currentSong.artist}</p>
                  <p className="music-song-desc">{currentSong.subtitle}</p>
                </div>

                {/* Real-time Progress Bar & Seeker */}
                <div className="music-progress-wrap">
                  <div className="music-time-row">
                    <span className="music-time-curr">{formatTime(currentTime)}</span>
                    <span className="music-time-dur">{formatTime(duration)}</span>
                  </div>
                  <div className="music-scrubber-track">
                    <input
                      type="range"
                      min="0"
                      max={duration || 100}
                      value={currentTime}
                      step="0.1"
                      onChange={(e) => handleSeek(parseFloat(e.target.value))}
                      className="music-seek-slider"
                      aria-label="Seek time"
                      style={{
                        background: `linear-gradient(to right, #E5B26E ${duration ? (currentTime / duration) * 100 : 0}%, rgba(229,178,110,0.2) ${duration ? (currentTime / duration) * 100 : 0}%)`
                      }}
                    />
                  </div>
                </div>

                {/* Transport Controls */}
                <div className="music-main-controls">
                  <button
                    className="music-ctrl-btn ctrl-prev"
                    onClick={playPrevSong}
                    title="Previous Song"
                    aria-label="Previous Song"
                  >
                    ⏮
                  </button>

                  <button
                    className={`music-ctrl-btn ctrl-play-main ${isPlayingAudio ? 'is-playing' : ''}`}
                    onClick={toggleAudio}
                    title={isPlayingAudio ? 'Pause Music' : 'Play Music'}
                    aria-label={isPlayingAudio ? 'Pause Music' : 'Play Music'}
                  >
                    {isPlayingAudio ? '⏸' : '▶'}
                  </button>

                  <button
                    className="music-ctrl-btn ctrl-next"
                    onClick={playNextSong}
                    title="Next Song"
                    aria-label="Next Song"
                  >
                    ⏭
                  </button>
                </div>

                {/* Volume Slider */}
                <div className="music-volume-row">
                  <button
                    className="music-vol-btn"
                    onClick={toggleMute}
                    title={isMuted ? 'Unmute' : 'Mute'}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted || volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    className="music-volume-slider"
                    aria-label="Volume Slider"
                    style={{
                      background: `linear-gradient(to right, #E5B26E ${(isMuted ? 0 : volume) * 100}%, rgba(229,178,110,0.2) ${(isMuted ? 0 : volume) * 100}%)`
                    }}
                  />
                  <span className="music-vol-percent">{Math.round((isMuted ? 0 : volume) * 100)}%</span>
                </div>
              </div>
            </div>

            {/* Song Selection / Playlist Drawer */}
            <div className="music-playlist-section">
              <h4 className="playlist-heading">Wedding Playlist</h4>
              <div className="playlist-grid">
                {PLAYLIST.map((song, idx) => (
                  <div
                    key={song.id}
                    className={`playlist-item ${idx === currentSongIndex ? 'active' : ''}`}
                    onClick={() => playSong(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') playSong(idx)
                    }}
                  >
                    <div className="playlist-item-thumb">
                      <img src={song.poster} alt={song.title} />
                      {idx === currentSongIndex && isPlayingAudio && (
                        <div className="playlist-item-playing-overlay">
                          <span className="mini-eq"></span>
                          <span className="mini-eq"></span>
                          <span className="mini-eq"></span>
                        </div>
                      )}
                    </div>
                    <div className="playlist-item-info">
                      <div className="playlist-item-top">
                        <span className="playlist-item-title">{song.title}</span>
                        <span className="playlist-item-badge">{song.label}</span>
                      </div>
                      <span className="playlist-item-artist">{song.artist}</span>
                    </div>
                    <div className="playlist-item-action">
                      {idx === currentSongIndex && isPlayingAudio ? '▶' : '♫'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          SECTION 1: HERO SCROLL-DRIVEN ARCH & INVITATION (Clean & Spacious)
          ========================================================= */}
      <div className="scroll-track" id="invitation">
        <div className="pinned-stage">
          <div className="stage-frame" id="stageFrame" ref={stageFrameRef}>

            {/* Atmospheric Blurred Video Background */}
            <div className="layer layer-video-bg" id="layerVideoBg">
              <video
                className="hero-bg-video"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              >
                <source src="/assets/hero-bg-video.mp4" type="video/mp4" />
              </video>
              <div className="hero-video-tint-overlay"></div>
            </div>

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

            {/* Polished Pandal Interior with Responsive Arch-Bound Typography */}
            <div className="layer layer-typography" id="layerTypography">
              <div className="typography-container">
                <div className="typo-block ganesha-invocation" id="ganeshaInvocation">
                  <img src="/assets/ganesha.svg" alt="Lord Ganesha" className="ganesha-icon" />
                  <span className="ganesha-shloka">|| Shree Ganeshay Namah ||</span>
                </div>

                <div className="typo-block parents-bride" id="parentsBride">
                  <span>Smt. Ushabai</span>
                  <span>&amp; Shri. Gyaneshwar Ramsingh Patil</span>
                </div>

                <div className="typo-block invite-line" id="inviteLine">
                  <span>cordially invite you to the wedding of their</span>
                  <span className="daughter-word">son</span>
                </div>

                <div className="typo-block couple-hero" id="coupleHero">
                  <h1 className="couple-name bride-name" id="brideName">
                    <strong>Jignesh</strong> <span className="couple-aka">(Avinash)</span>
                  </h1>
                  <div className="connector-amp" id="connectorAmp">&amp;</div>
                  <h1 className="couple-name groom-name" id="groomName">
                    <strong>Shreya</strong> <span className="couple-aka">(Palak)</span>
                  </h1>
                </div>

                <div className="typo-block parents-groom" id="parentsGroom">
                  <span className="son-of-word">daughter of</span>
                  <span>Smt. Sharda</span>
                  <span>&amp; Shri. Ravindra Mahadeorao Dhengekar</span>
                </div>

                <div className="filigree-divider-wrap" id="filigreeDivider">
                  <img src="/assets/filigree-divider.svg" alt="" />
                </div>

                <div className="typo-block date-time" id="dateTime">
                  <strong className="date-text">Monday, 4 January 2027</strong>
                  <span className="time-text">7:15 PM (Goraj Muhurat)</span>
                </div>

                <div className="typo-block venue" id="venue">
                  <span className="at-word">at</span>
                  <span>Greenland Resort</span>
                  <span>Palsana-Baleshwar Rd, Kadodara, Baleshwar, Gujarat 394317</span>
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
          {/* Full-Screen Pre-Blurred Background (Active Photo stretched to 100vw x 100vh) */}
          <div className="sticky-gallery-bg-layer">
            {romanticPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className={`sticky-gallery-bg-slide ${index === activeGalleryIndex ? 'active' : ''}`}
              >
                <img
                  src={photo.bgSrc}
                  alt=""
                  className="sticky-gallery-bg-img"
                  loading="eager"
                  decoding="async"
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
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToGallerySlide(idx)}
                  aria-label={`View photo ${idx + 1}`}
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
                    decoding="async"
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
          <span className="section-subtitle">Monday, 4 January 2027 • 7:15 PM (Goraj Muhurat)</span>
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
          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/music.svg" alt="Mehendi & Sangeet" />
            </div>
            <h3 className="event-name">Mehendi &amp; Sangeet</h3>
            <div className="event-datetime">2 January 2027 (Saturday)</div>
            <div className="event-time">Time : 7:00 PM</div>
            <p className="event-desc">
              Intricate henna art, scintillating musical performances, dholak beats, and lively dancing under the stars.
            </p>
          </div>

          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/haldi.svg" alt="Haldi" />
            </div>
            <h3 className="event-name">Haldi Rasam</h3>
            <div className="event-datetime">3 January 2027 (Sunday)</div>
            <div className="event-time">Time : 5:30 PM</div>
            <p className="event-desc">
              Drenched in fragrant turmeric paste, golden marigold petals, and blessings of prosperity and radiance.
            </p>
          </div>

          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/kalash.svg" alt="Baraat" />
            </div>
            <h3 className="event-name">Vedic Vivah</h3>
            <div className="event-datetime">4 January 2027 (Monday)</div>
            <div className="event-time">Time : 9:00 AM</div>
            <p className="event-desc">
              A sacred union of two souls, blessed with Vedic traditions and timeless rituals.
            </p>
          </div>

          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/kalash.svg" alt="Baraat" />
            </div>
            <h3 className="event-name">Baraat &amp; Swagat</h3>
            <div className="event-datetime">4 January 2027 (Monday)</div>
            <div className="event-time">Time : 7:30 PM</div>
            <p className="event-desc">
              The grand groom procession with joyous dhol rhythms, followed by the auspicious Milni garland greeting.
            </p>
          </div>

          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/rings.svg" alt="Reception" />
            </div>
            <h3 className="event-name">Reception &amp; Dinner</h3>
            <div className="event-datetime">4 January 2027 (Monday)</div>
            <div className="event-time">Time : 8:00 PM onwards</div>
            <p className="event-desc">
              A warm royal feast to honor <strong>Jignesh</strong> (Avinash) &amp; <strong>Shreya</strong> (Palak), surrounded by heartfelt blessings.
            </p>
          </div>

          <div className="event-card">
            <div className="event-icon-circle">
              <img src="/assets/pheras.svg" alt="Pheras" />
            </div>
            <h3 className="event-name">Varmala</h3>
            <div className="event-datetime">4 January 2027 (Monday)</div>
            <div className="event-time">Time : 9:00 PM</div>
            <p className="event-desc">
              A garland of love exchanged between the bride and groom, symbolizing their acceptance of each other as husband and wife.
            </p>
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
            <div className="story-year">Groom</div>
            <div className="story-content">
              <h4><strong>Jignesh</strong> <small className="banner-aka">(Avinash)</small> — Aeronautical Engineer</h4>
              <p>
                Grandson of Late Shri. Ramsingh Mahadu Patil &amp; second son of Smt. Ushabai and Shri. Gyaneshwar Ramsingh Patil. Rooted in Devgaon (Chopda, Jalgaon) and residing in Limbayat, Surat.
              </p>
            </div>
          </div>

          <div className="story-card">
            <div className="story-year">Bride</div>
            <div className="story-content">
              <h4><strong>Shreya</strong> <small className="banner-aka">(Palak)</small> — MBA</h4>
              <p>
                Granddaughter of Shri. Mahadeorao Nathuji Dhengekar &amp; beloved daughter of Smt. Sharda and Shri. Ravindra Mahadeorao Dhengekar, residing in Jolwa, Surat.
              </p>
            </div>
          </div>

          <div className="story-card">
            <div className="story-year">2027</div>
            <div className="story-content">
              <h4>Two Families, One Celebration</h4>
              <p>
                On Monday, 4 January 2027 at 7:15 PM , the Patil &amp; Dhengekar families unite to bless <strong>Jignesh</strong> &amp; <strong>Shreya</strong>&apos;s lifelong journey together.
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
            <h3>Greenland Resort</h3>
            <div className="venue-address">
              Palsana-Baleshwar Rd, next to Sanskar Vidhya Sankul,<br />
              Kadodara, Baleshwar, Gujarat 394317
            </div>
            <div className="venue-actions">
              <a
                className="btn-primary"
                href="https://www.google.com/maps/search/?api=1&query=21.121540767794414,72.97362951111451"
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
            <h4>Greenland Resort — Live Map</h4>
            <div className="venue-map-embed">
              <iframe
                title="Greenland Resort Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.774846505783!2d72.97362951111451!3d21.121540767794414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be05bfc692f6727%3A0xdef995d0a59109bd!2sGreenland%20Resort!5e0!3m2!1sen!2sin!4v1796366148810!5m2!1sen!2sin"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p style={{ fontSize: '14.5px', fontStyle: 'italic', color: '#6C584C' }}>
              Palsana-Baleshwar Rd, next to Sanskar Vidhya Sankul, Kadodara, Gujarat
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6: FORMAL INVITATION & FAMILY MEMBER LIST
          ========================================================= */}
      <section className="section-wrapper" id="family">
        <div className="section-header">
          <span className="section-subtitle">Cordial Invitation</span>
          <h2 className="section-title">Invitation &amp; Family</h2>
          <img src="/assets/filigree-divider.svg" alt="" className="section-divider" />
        </div>

        {/* Invitation Form Card */}
        <div className="invitation-form-sheet">
          <div className="invitation-inner-border">
            <div className="invitation-shloka">
              <img src="/assets/ganesha.svg" alt="Lord Ganesha" className="invitation-ganesha-icon" />
              <span>|| Shree Ganeshay Namah ||</span>
            </div>

            <p className="invitation-intro">
              With immense joy and happiness, we cordially invite you and your entire family to grace the auspicious wedding ceremony of
            </p>

            <div className="invitation-couple-banner">
              <span><strong>Jignesh</strong> <small className="banner-aka">(Avinash)</small></span>
              <span className="couple-banner-amp">&amp;</span>
              <span><strong>Shreya</strong> <small className="banner-aka">(Palak)</small></span>
            </div>

            <div className="invitation-hosts-row">
              <div className="invitation-host-block">
                <span className="host-role-tag">The Groom • Aeronautical Engineer</span>
                <strong><strong>Jignesh</strong> (Avinash) Patil</strong>
                <span className="host-subline">Second son of Smt. Ushabai &amp; Shri. Gyaneshwar Ramsingh Patil</span>
                <span className="host-subline">Grandson of Late Shri. Ramsingh Mahadu Patil</span>
                <span className="host-subline">Native: Devgaon, Chopda, Jalgaon • Present: Limbayat, Surat</span>
              </div>
              <span className="invitation-host-amp">&amp;</span>
              <div className="invitation-host-block">
                <span className="host-role-tag">The Bride • MBA</span>
                <strong><strong>Shreya</strong> (Palak) Dhengekar</strong>
                <span className="host-subline">Beloved daughter of Smt. Sharda &amp; Shri. Ravindra Mahadeorao Dhengekar</span>
                <span className="host-subline">Granddaughter of Shri. Mahadeorao Nathuji Dhengekar</span>
                <span className="host-subline">Residence: Jolwa, Surat</span>
              </div>
            </div>

            <p className="invitation-request">
              Your gracious presence and blessings will make this special occasion even more memorable. We sincerely request you to join us with your family and bless the newlyweds as they begin their beautiful journey together.
            </p>

            <div className="invitation-details-table">
              <div className="invitation-detail-row">
                <span className="detail-label">Shubh Vivah</span>
                <span className="detail-value">Monday, 4 January 2027</span>
              </div>
              <div className="invitation-detail-row">
                <span className="detail-label">Venue</span>
                <span className="detail-value">Greenland Resort, Palsana-Baleshwar Rd, next to Sanskar Vidhya Sankul, Kadodara, Baleshwar, Gujarat 394317</span>
              </div>
            </div>

            <div className="invitation-signoff">
              <span>✦ With Warm Regards — The Patil Family & The Dhengekar Family ✦</span>
            </div>
          </div>
        </div>

        {/* List of Family Members */}
        <div className="family-directory-wrapper">
          <div className="family-directory-header">
            <span className="family-directory-kicker">Invitation From the Family</span>
            <h3>Inviting Family Members</h3>
          </div>
          <div className="family-bal-manuhar pb-6">
            <span className="bal-manuhar-label">✦ Groom&apos;s Family ✦</span>
            <span className="bal-manuhar-note">With warm regards &amp; blessings for  <strong>Jignesh</strong> (Avinash)  &amp; <strong>Shreya</strong> (Palak)</span>
          </div>
          <div className="family-senior-banner">
            <span className="senior-label">Senior Family Member</span>
            <strong>Shantabai Ramsingh Patil</strong>
          </div>

          <div className="family-directory-grid">
            {/* Family Members */}
            <div className="family-side-card">
              <div className="family-side-title-wrap">
                <span className="family-side-tag">Patil Family</span>
                <h4>Family Members</h4>
              </div>

              <div className="family-group">
                <h5>Elders &amp; Inviters</h5>
                <ul className="family-name-list">
                  <li>Shri. Pratapsingh Ramsingh Patil</li>
                  <li>Shri. Darasingh Ramsingh Patil</li>
                  <li>
                    Shri. Gyaneshwar (Nanabhau) Ramsingh Patil
                    <span className="member-role-note">President – Rane Rajput Yuva Samaj Seva Trust, Surat.</span>
                  </li>
                  <li>Shri. Arjunsingh Pratapsingh Patil</li>
                  <li>Shri. Yogesh Pratapsingh Patil</li>
                  <li>Shri. Hitesh Gyaneshwar Patil</li>
                  <li>Chiranjeev Pawansingh Arjunsingh Patil</li>
                  <li>Chiranjeev Vaibhav Hitesh Patil</li>
                </ul>
              </div>
            </div>

            {/* Women of the Family */}
            <div className="family-side-card">
              <div className="family-side-title-wrap">
                <span className="family-side-tag">Patil Family</span>
                <h4>Women of the Family</h4>
              </div>

              <div className="family-group">
                <h5>Matriarchs, Mothers &amp; Sisters</h5>
                <ul className="family-name-list">
                  <li>Smt. Pushpabai Pratapsingh Patil</li>
                  <li>Smt. Rekhabai Dayarsingh Patil</li>
                  <li>Smt. Ushabai Gyaneshwar Patil</li>
                  <li>Smt. Rohini Arjunsingh Patil</li>
                  <li>Smt. Shubhangi Yogesh Patil</li>
                  <li>Smt. Vaishali Hitesh Patil</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="family-bal-manuhar pb-6">
            <span className="bal-manuhar-label">✦ Bride&apos;s Family ✦</span>
            <span className="bal-manuhar-note">With warm regards &amp; blessings for <strong>Jignesh</strong> (Avinash) &amp; <strong>Shreya</strong> (Palak)</span>
          </div>
          <div className="family-senior-banner">
            <span className="senior-label">Senior Family Member</span>
            <strong>Shri Mahadeorao Nathuji Dhengekar &amp; Smt. Kantabai Mahadeorao Dhengekar</strong>
          </div>
          <div className="family-directory-grid">
            {/* Family Members */}
            <div className="family-side-card">
              <div className="family-side-title-wrap">
                <span className="family-side-tag">Dhengekar Family</span>
                <h4>Family Members</h4>
              </div>

              <div className="family-group">
                <h5>Elders &amp; Inviters</h5>
                <ul className="family-name-list">
                  <li>Shri Ravindra Mahadeorao Dhengekar</li>
                  <li>Shri Sanjay Mahadeorao Dhengekar</li>
                  <li>Shri Sunil Mahadeorao Dhengekar</li>
                  <li>Chiranjeev Shantanu Ravindra Dhengekar</li>
                </ul>
              </div>
            </div>

            {/* Women of the Family */}
            <div className="family-side-card">
              <div className="family-side-title-wrap">
                <span className="family-side-tag">Dhengekar Family</span>
                <h4>Women of the Family</h4>
              </div>

              <div className="family-group">
                <h5>Matriarchs, Mothers &amp; Sisters</h5>
                <ul className="family-name-list">
                  <li>Smt. Sharda Ravindra Dhengekar</li>
                  <li>Smt. Kavita Sanjay Dhengekar</li>
                  <li>Kumari Vaishnavi Sanjay Dhengekar</li>
                </ul>
              </div>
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
