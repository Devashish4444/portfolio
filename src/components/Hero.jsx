import { useEffect, useState } from 'react'
import './Hero.css'

const roles = ['senior data engineer', 'analytics engineer', 'pipeline architect']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [phase, setPhase] = useState('typing') // typing | pausing | deleting

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (phase === 'typing') {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55)
      } else {
        timeout = setTimeout(() => setPhase('pausing'), 1400)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('deleting'), 200)
    } else if (phase === 'deleting') {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30)
      } else {
        setRoleIndex((i) => (i + 1) % roles.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, phase, roleIndex])

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">$ whoami</p>
          <h1 className="hero__title">
            Devashish Bhadoria
            <span className="hero__role">
              <span className="hero__role-text">{displayed}</span>
              <span className="hero__cursor" aria-hidden="true" />
            </span>
          </h1>
          <p className="hero__lede">
            I build scalable pipelines, dbt models, and dimensional data solutions on
            Snowflake and Azure for financial services. 6+ years focused on automation,
            data quality, and analytics-ready infrastructure that powers reliable
            enterprise reporting.
          </p>
          <div className="hero__actions">
            <a href="#work" className="hero__btn hero__btn--primary">
              View projects
            </a>
            <a href="#contact" className="hero__btn hero__btn--ghost">
              Get in touch
            </a>
          </div>
          <div className="hero__stack">
            <span className="hero__stack-label">stack</span>
            <span className="hero__stack-items">
              Snowflake · dbt · PySpark · Airflow · Python · SQL
            </span>
          </div>
        </div>

        <div className="hero__panel" aria-hidden="true">
          <div className="hero__panel-header">
            <span className="hero__panel-dot" />
            <span className="hero__panel-dot" />
            <span className="hero__panel-dot" />
            <span className="hero__panel-title">dbt_run.log</span>
          </div>
          <div className="hero__panel-body">
            <div className="hero__log-line">
              <span className="hero__log-time">02:14:01</span>
              <span className="hero__log-ok">OK</span> extract: policy_claims (100+ tables)
            </div>
            <div className="hero__log-line">
              <span className="hero__log-time">02:14:03</span>
              <span className="hero__log-ok">OK</span> dbt run + test: 100% pass
            </div>
            <div className="hero__log-line">
              <span className="hero__log-time">02:14:07</span>
              <span className="hero__log-ok">OK</span> load: snowflake.fact_pnc_reporting
            </div>
            <div className="hero__log-line hero__log-line--signal">
              <span className="hero__log-time">02:14:08</span>
              <span className="hero__log-signal">●</span> query perf +30-40%
            </div>
            <div className="hero__sparkline">
              {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85].map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
