import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import HeroCloud from '../components/HeroCloud.jsx'
import { Arrow, Globe, Phone } from '../components/Icons.jsx'

const SERVICES = [
  {
    title: 'Website Development',
    text: 'Modern, fast and responsive websites that bring your brand to life.',
    icon: '/icon-web.png',
    tone: 'green',
  },
  {
    title: 'Mobile App Development',
    text: 'iOS & Android apps with smooth performance and great user experience.',
    icon: '/icon-mobile.png',
    tone: 'blue',
  },
  {
    title: 'Custom Solutions',
    text: 'Tailored software and integrations for your unique needs.',
    icon: '/icon-api.png',
    tone: 'purple',
  },
  {
    title: 'IoT & Cloud Services',
    text: 'Connect your devices and scale with secure, reliable cloud infrastructure.',
    icon: '/icon-iot.png',
    tone: 'yellow',
  },
]

export default function Home() {
  useEffect(() => {
    document.title = 'Doodle IOT'
  }, [])

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-scene">
          <img src="/hero-scene.jpg" alt="" className="hero-img" />
          <HeroCloud />
          <span className="tag tag-web" aria-hidden="true">
            <Globe /> Websites
          </span>
          <span className="tag tag-apps" aria-hidden="true">
            <Phone /> Apps
          </span>
          <div className="mascot">
            <Link to="/team" className="talk">
              <img src="/logo-cloud.png" alt="" className="talk-cloud" />
              <span className="talk-text">
                <span className="talk-name">
                  Doodle IoT
                  <span className="talk-live" />
                </span>
                <span className="talk-line">
                  Let&apos;s build something <em>great</em>
                  <Arrow />
                </span>
              </span>
            </Link>
            <img src="/avatar.png" alt="" className="avatar" />
          </div>
        </div>

        <div className="hero-inner">
          <div className="hero-copy">
            <p className="pill">
              <span className="dot" />
              Build <i>•</i> Connect <i>•</i> Grow
            </p>
            <h1>Turn Your Ideas Into Digital Experiences</h1>
            <p className="lead">
              Doodle IoT builds modern websites and applications that help businesses grow. From
              concept to launch, we turn your ideas into powerful digital solutions.
            </p>
            <div className="actions">
              <Link to="/team" className="btn btn-dark">
                Start Your Project <Arrow />
              </Link>
              <Link to={{ pathname: '/', hash: '#services' }} className="btn btn-light">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>

        <aside className="assistant" aria-label="Doodle AI assistant">
          <header>
            <img src="/logo-cloud.png" alt="" />
            <strong>Doodle</strong>
            <span className="online" />
            <span className="muted">AI Assistant</span>
          </header>
          <p className="msg">Hi! I&apos;m Doodle, your AI assistant. How can I help you today?</p>
          <div className="chips">
            <Link to={{ pathname: '/', hash: '#services' }}>Build a website</Link>
            <Link to={{ pathname: '/', hash: '#services' }}>Create a mobile app</Link>
          </div>
          <div className="chips last">
            <Link to={{ pathname: '/', hash: '#services' }}>Tell me about your services</Link>
            <Link to="/team" className="send" aria-label="Talk to the team">
              <Arrow />
            </Link>
          </div>
        </aside>
      </section>

      <section id="services" className="services">
        <div className="services-intro">
          <p className="eyebrow">
            <span className="dot" />
            Our services
          </p>
          <h2>
            Everything You Need
            <br />
            in One Place
          </h2>
          <p>
            We provide end-to-end development services for modern businesses. Whether you need a
            website, a mobile app, or a custom solution — we&apos;ve got you covered.
          </p>
        </div>
        <div className="service-grid">
          {SERVICES.map((service) => (
            <Link key={service.title} to="/about" className={`service tone-${service.tone}`}>
              <img src={service.icon} alt="" />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="round">
                <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta-brand">
          <img src="/logo-cloud.png" alt="" className="cta-cloud" />
          <img src="/logo-word-white.png" alt="Doodle IOT" className="cta-word" />
        </div>
        <div className="cta-copy">
          <h2>Ready to build your next big idea?</h2>
          <p>Let&apos;s create something amazing together.</p>
        </div>
        <Link to="/team" className="btn btn-lime">
          Get Started <Arrow />
        </Link>
      </section>
    </main>
  )
}
