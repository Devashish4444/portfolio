import { projects } from '../data/projects'
import Reveal from './Reveal'
import './Projects.css'

export default function Projects() {
  return (
    <section id="work" className="projects">
      <div className="container">
        <Reveal className="projects__head">
          <p className="projects__eyebrow">$ ls ./projects</p>
          <h2 className="projects__title">Selected work</h2>
        </Reveal>

        <div className="projects__list">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08}>
              <article className="project-row">
                <div className="project-row__meta">
                  <span className="project-row__id">{project.id}</span>
                  <span className="project-row__tag">{project.tag}</span>
                </div>

                <div className="project-row__content">
                  <h3 className="project-row__title">{project.title}</h3>

                  <dl className="project-row__facts">
                    <div>
                      <dt>Problem</dt>
                      <dd>{project.problem}</dd>
                    </div>
                    <div>
                      <dt>Approach</dt>
                      <dd>{project.approach}</dd>
                    </div>
                    <div>
                      <dt>Result</dt>
                      <dd className="project-row__result">{project.result}</dd>
                    </div>
                  </dl>

                  <div className="project-row__footer">
                    <ul className="project-row__stack">
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <div className="project-row__links">
                      <a href={project.links.github}>Code →</a>
                      <a href={project.links.demo}>Live demo →</a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
