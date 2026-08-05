import Reveal from './Reveal'
import './About.css'

const skills = [
  { group: 'Data Engineering & Modeling', items: ['Snowflake', 'dbt', 'Informatica', 'ELT/ETL', 'PySpark', 'Airflow'] },
  { group: 'Analysis & Visualization', items: ['Tableau', 'Looker Studio', 'Pandas', 'Seaborn', 'Matplotlib'] },
  { group: 'Programming', items: ['SQL', 'Python', 'R'] },
  { group: 'Cloud & Tools', items: ['AWS', 'Azure', 'Git', 'Jira'] },
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <Reveal>
          <p className="about__eyebrow">$ cat about.md</p>
          <h2 className="about__title">About</h2>
          <p className="about__body">
            I'm a Senior Data & Analytics Engineer with 6+ years building scalable
            pipelines, dbt models, and dimensional data solutions on Snowflake and
            Azure in financial services. I care about automation, data quality, and
            building analytics-ready infrastructure that powers reliable enterprise
            reporting.
          </p>
          <p className="about__body">
            Currently at USAA (via TCS) in Plano, TX, where I've improved query
            performance by 30-40%, cut recurring data defects by 40%, and reduced
            manual validation effort by 70% through automated ETL testing and
            business rule enforcement. Previously worked as a Data Analyst at
            WebCraft IT in Indore, India.
          </p>
          <p className="about__body">
            M.S. in Information Technology, UNC Charlotte. B.E. in Electronics &amp;
            Communication, RGPV.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="about__skills">
          {skills.map((group) => (
            <div key={group.group} className="about__skill-group">
              <span className="about__skill-label">{group.group}</span>
              <div className="about__skill-items">
                {group.items.map((item) => (
                  <span key={item} className="about__skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
