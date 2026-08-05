import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import Reveal from './Reveal'
import './Impact.css'

const metrics = [
  { value: 40, suffix: '%', label: 'Query performance improved', context: 'Snowflake warehouse re-architecture' },
  { value: 70, suffix: '%', label: 'Less manual validation effort', context: 'Automated ETL testing with Python + SQL' },
  { value: 40, suffix: '%', label: 'Fewer recurring data defects', context: 'End-to-end validation & reconciliation' },
  { value: 100, suffix: '+', label: 'Tables covered by dbt tests', context: 'Docs + lineage across the warehouse' },
]

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { duration: 1.4, bounce: 0 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (inView) motionValue.set(value)
  }, [inView, value, motionValue])

  useEffect(() => {
    return spring.on('change', (v) => setDisplay(Math.round(v)))
  }, [spring])

  return (
    <span ref={ref} className="impact__number">
      {display}
      <span className="impact__suffix">{suffix}</span>
    </span>
  )
}

export default function Impact() {
  return (
    <section id="impact" className="impact">
      <div className="container">
        <Reveal>
          <p className="impact__eyebrow">$ SELECT * FROM impact</p>
          <h2 className="impact__title">Measured, not implied</h2>
        </Reveal>

        <div className="impact__grid">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08} className="impact__card">
              <Counter value={m.value} suffix={m.suffix} />
              <p className="impact__label">{m.label}</p>
              <p className="impact__context">{m.context}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
