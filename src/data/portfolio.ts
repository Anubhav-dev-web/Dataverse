import marketIntelImg from "@/assets/market-intel.png.asset.json";
import cityInsightsImg from "@/assets/city-insights.png.asset.json";
import blinkitImg from "@/assets/blinkit.png.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export const profile = {
  name: "Anubhav Verma",
  role: "Data Analyst",
  company: "GlobalLogic",
  location: "Delhi, India",
  email: "anubhavv2002@gmail.com",
  phone: "+91 8924069007",
  resumeUrl: resumeAsset.url,
  headline: "Transforming Complex Data Into Strategic Business Insights",
  subheadline:
    "Data Analyst at GlobalLogic building ML data preparation pipelines, automated reporting systems, and BI dashboards that drive operational decisions.",
  summary:
    "Data Analyst with hands-on experience at GlobalLogic — specializing in business intelligence, automated reporting, and dashboard development. Skilled in translating raw datasets into actionable insights, with strong command of Python, SQL, Power BI, Apache Airflow and Google Apps Script automation.",
  socials: {
    github: "https://github.com/Anubhav-dev-web",
    linkedin: "https://www.linkedin.com/in/anubhav-verma-g64/",
    kaggle: "https://www.kaggle.com/tonystarkm1",
    huggingface: "https://huggingface.co/anubhav-g64",
  },
};

export const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "Projects Shipped", value: "10+" },
  { label: "Data Quality", value: "97%+" },
  { label: "Manual Effort Cut", value: "80%" },
];

export const roles = [
  "Data Analyst",
  "BI Engineer",
  "Data Engineer",
  "Pipeline Architect",
  "Dashboard Designer",
];

export type SkillCategory = {
  name: string;
  icon: string;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Programming & DB",
    icon: "code-2",
    skills: [
      { name: "Python (pandas, NumPy)", level: 92 },
      { name: "SQL / PostgreSQL", level: 90 },
      { name: "SQLAlchemy / psycopg2", level: 85 },
      { name: "Excel / Power Query", level: 95 },
    ],
  },
  {
    name: "Data Engineering",
    icon: "database",
    skills: [
      { name: "Apache Airflow", level: 82 },
      { name: "ETL Pipelines", level: 88 },
      { name: "Star Schema / Warehousing", level: 84 },
      { name: "API Integration", level: 86 },
    ],
  },
  {
    name: "Analytics",
    icon: "bar-chart-3",
    skills: [
      { name: "EDA", level: 92 },
      { name: "A/B Testing", level: 80 },
      { name: "KPI Tracking", level: 90 },
      { name: "Statistical Analysis", level: 85 },
    ],
  },
  {
    name: "BI & Automation",
    icon: "brain-circuit",
    skills: [
      { name: "Power BI / DAX", level: 90 },
      { name: "Looker Studio", level: 80 },
      { name: "Google Apps Script", level: 88 },
      { name: "Web Scraping / Git", level: 85 },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  repo: string;
  demo?: string;
  tags: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
  category: ("Python" | "SQL" | "Power BI" | "Airflow" | "Analytics" | "Visualization")[];
};

export const projects: Project[] = [
  {
    slug: "market-intelligence",
    title: "NSE Market Pulse — End-to-End Market Analytics",
    tagline: "Real-time pipeline for 50 NSE equities, commodities & indices.",
    description:
      "Built an end-to-end real-time market data pipeline using Yahoo Finance API and Apache Airflow on WSL2/Ubuntu, with a PostgreSQL star-schema warehouse and an interactive Power BI dashboard for stock screening, sector rotation, and trend monitoring.",
    image: marketIntelImg.url,
    repo: "https://github.com/Anubhav-dev-web/Stock-market-intelligence-system",
    tags: ["Python", "Airflow", "PostgreSQL", "Power BI"],
    stack: ["Python", "Airflow", "PostgreSQL", "SQLAlchemy", "Power BI", "DAX"],
    metrics: [
      { label: "Instruments", value: "50+" },
      { label: "Schema", value: "Star" },
      { label: "Indicators", value: "RSI · MA · BB" },
    ],
    highlights: [
      "Ingestion of 50 NSE equities, commodities and indices via Yahoo Finance API + Airflow.",
      "PostgreSQL star-schema warehouse built with SQLAlchemy & psycopg2 for analytical queries.",
      "Technical indicators (RSI, Bollinger Bands, Moving Averages) computed in pandas.",
      "Power BI dashboard with DAX measures for sector rotation & trend monitoring.",
    ],
    category: ["Python", "Airflow", "SQL", "Power BI", "Analytics"],
  },
  {
    slug: "city-insights-360",
    title: "City Insights 360 — Urban Performance Dashboard",
    tagline: "Benchmarking 30+ global cities across 5 urban metrics.",
    description:
      "Interactive Power BI dashboard integrating AQI, traffic, demographics, healthcare, and digital infrastructure across 30+ global cities, enabling policy-level decision-making with dynamic slicers, maps, and drill-down charts.",
    image: cityInsightsImg.url,
    repo: "https://github.com/Anubhav-dev-web/City-Insights-360",
    tags: ["Power BI", "Python", "Excel", "Geospatial"],
    stack: ["Power BI", "Python", "Excel", "DAX"],
    metrics: [
      { label: "Cities", value: "30+" },
      { label: "Metrics", value: "5" },
      { label: "Avg AQI", value: "251" },
    ],
    highlights: [
      "Cleaned & integrated multi-source datasets in Python and Excel.",
      "Executive summary view: AQI, congestion, facility density, growth %, digital score.",
      "Dynamic geospatial map and time-series trends across global cities.",
    ],
    category: ["Power BI", "Python", "Visualization", "Analytics"],
  },
  {
    slug: "blinkit-analytics",
    title: "Blinkit Outlet Performance Dashboard",
    tagline: "$1.20M sales · 8,523 items · 2011–2022 outlet trends.",
    description:
      "Power BI sales dashboard tracking $1.20M in sales, 8,523 items, and outlet KPIs — with dynamic filter panels by location, product category, and outlet size for leadership-level monitoring.",
    image: blinkitImg.url,
    repo: "https://github.com/Anubhav-dev-web/Blinkit-Outlet-Performance",
    tags: ["Power BI", "DAX", "ETL"],
    stack: ["Power BI", "DAX", "Power Query", "Excel"],
    metrics: [
      { label: "Total Sales", value: "$1.20M" },
      { label: "Items", value: "8,523" },
      { label: "Avg Rating", value: "3.9" },
    ],
    highlights: [
      "Tracks total sales, average sales, item count, avg rating and outlet KPIs.",
      "Outlet establishment trend analysis (2011–2022) for market expansion decisions.",
      "Dynamic filters by location, product category, and outlet size.",
    ],
    category: ["Power BI", "Visualization", "Analytics"],
  },
];

export const projectFilters = [
  "All",
  "Python",
  "SQL",
  "Power BI",
  "Airflow",
  "Analytics",
  "Visualization",
] as const;

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
};

export const experiences: Experience[] = [
  {
    role: "Data Analyst",
    company: "GlobalLogic",
    period: "August 2024 — Present",
    location: "India",
    description:
      "Building ML data preparation pipelines and automated reporting systems that power client AI teams and operational decisions.",
    responsibilities: [
      "Built and maintained an end-to-end ML data preparation pipeline — from raw web-scraped ingestion through ETL to structured delivery for client AI teams.",
      "Processed high-volume datasets with deduplication, null handling, outlier detection, and schema standardization.",
      "Ran EDA on each ingestion batch to validate distributions, detect anomalies, and confirm dataset representativeness.",
      "Designed an automated reporting system in Google Apps Script — compiling KPIs, quality metrics, and project health into daily client reports.",
      "Defined data acceptance criteria and validation workflows with client stakeholders.",
    ],
    achievements: [
      "Maintained 97%+ data quality across all client deliveries.",
      "Eliminated ~80% of manual reporting effort through Apps Script automation.",
      "Established quality gates aligned with downstream ML pipeline requirements.",
    ],
  },
];
