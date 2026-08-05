export const projects = [
  {
    id: '01',
    tag: 'Analytics Engineering',
    title: 'Airbnb dbt + Snowflake pipeline',
    problem:
      'Raw Airbnb listing and booking data had no consistent, tested transformation layer — making it hard to trust for downstream analytics.',
    approach:
      'Built dbt models in Snowflake to transform raw data into analytics-ready tables, with tests, snapshots, and documentation to track lineage and catch breakages early.',
    stack: ['dbt', 'Snowflake', 'SQL'],
    result: 'Reliable, tested, analytics-ready tables with full lineage and documentation coverage.',
    links: { github: 'https://github.com/Devashish4444', demo: '#' },
  },
  {
    id: '02',
    tag: 'Data Engineering / Cloud',
    title: 'Spotify end-to-end Azure pipeline',
    problem:
      'Needed a production-style batch data platform to ingest, structure, and govern streaming-style listening data at scale.',
    approach:
      'Designed a batch Azure data platform using Data Factory and Databricks Auto Loader, implemented a medallion architecture with Delta Live Tables, applied SCD Type 2 dimensional modeling, governed assets with Unity Catalog, and deployed via CI/CD using Databricks asset bundles.',
    stack: ['Azure Data Factory', 'Databricks', 'Delta Live Tables', 'Unity Catalog', 'CI/CD'],
    result: 'Fully governed medallion pipeline with automated CI/CD deployment and historical tracking via SCD Type 2.',
    links: { github: 'https://github.com/Devashish4444', demo: '#' },
  },
  {
    id: '03',
    tag: 'Data Warehouse / Enterprise',
    title: 'P&C insurance reporting warehouse (USAA)',
    problem:
      'Property & Casualty reporting relied on slow, inconsistent datasets, making dashboards sluggish for 50+ business and analytics users.',
    approach:
      'Architected and enhanced a Snowflake data warehouse with analytics-ready dimensional models, implemented dbt models/tests/documentation across 100+ tables, and automated ETL validation and business rule enforcement in Python and SQL.',
    stack: ['Snowflake', 'dbt', 'Python', 'SQL', 'Tableau'],
    result: 'Query performance up 30-40%, manual validation effort down 70%, recurring data defects down 40%.',
    links: { github: 'https://github.com/Devashish4444', demo: '#' },
  },
]
