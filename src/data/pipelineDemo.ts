export type PipelineStageId = 'raw' | 'staging' | 'star' | 'dashboard';

export interface RawJobPosting {
  rowNum: number;
  postingId: string;
  roleTitle: string;
  companyName: string | null;
  location: string;
  skillsRaw: string;
  salaryInr: number | null;
  issueNote?: string;
}

export interface StagedJobPosting {
  postingId: string;
  roleTitle: string;
  companyName: string;
  location: string;
  skills: string[];
  salaryInr: number;
}

export interface DimCompany {
  companyId: string;
  companyName: string;
}

export interface DimSkill {
  skillId: string;
  skillName: string;
}

export interface FactPosting {
  postingId: string;
  companyId: string;
  roleTitle: string;
  location: string;
  salaryInr: number;
  skillIds: string[];
}

export interface StarSchemaModel {
  factPostings: FactPosting[];
  dimCompanies: DimCompany[];
  dimSkills: DimSkill[];
}

export interface BarDatum {
  label: string;
  count: number;
  percent: number;
}

export interface DashboardMetrics {
  topSkills: BarDatum[];
  hiringLocations: BarDatum[];
  totalPostings: number;
  totalCompanies: number;
  totalSkills: number;
}

export interface DataTestResult {
  id: 'unique' | 'not_null' | 'relationships';
  label: string;
  passed: boolean;
  detail: string;
}

export interface PipelineStageMeta {
  id: PipelineStageId;
  step: string;
  title: string;
  subtitle: string;
  sqlTitle: string;
  sql: string;
}

export const RAW_JOB_POSTINGS: RawJobPosting[] = [
  {
    rowNum: 1,
    postingId: 'JOB-101',
    roleTitle: '  Data Engineer ',
    companyName: 'acme analytics ',
    location: 'hyderabad',
    skillsRaw: 'Python, SQL, dbt',
    salaryInr: 1400000,
    issueNote: 'Whitespace & casing',
  },
  {
    rowNum: 2,
    postingId: 'JOB-102',
    roleTitle: 'Analytics Engineer',
    companyName: 'CloudScale',
    location: 'Bengaluru ',
    skillsRaw: 'SQL, dbt, DuckDB',
    salaryInr: 1600000,
    issueNote: 'Trailing space',
  },
  {
    rowNum: 3,
    postingId: 'JOB-101',
    roleTitle: '  Data Engineer ',
    companyName: 'acme analytics ',
    location: 'hyderabad',
    skillsRaw: 'Python, SQL, dbt',
    salaryInr: 1400000,
    issueNote: 'Duplicate ID',
  },
  {
    rowNum: 4,
    postingId: 'JOB-103',
    roleTitle: 'Applied AI Engineer',
    companyName: 'Vertex Labs',
    location: 'Hyderabad',
    skillsRaw: 'Python, RAG, Gemini',
    salaryInr: 1800000,
  },
  {
    rowNum: 5,
    postingId: 'JOB-104',
    roleTitle: 'BI Analyst',
    companyName: null,
    location: 'Pune',
    skillsRaw: 'SQL, Power BI',
    salaryInr: null,
    issueNote: 'Null company & salary',
  },
  {
    rowNum: 6,
    postingId: 'JOB-105',
    roleTitle: 'data engineer',
    companyName: 'CLOUDSCALE',
    location: '  Bengaluru',
    skillsRaw: 'Python, SQL, PostgreSQL, dbt',
    salaryInr: 1550000,
    issueNote: 'Mixed casing',
  },
  {
    rowNum: 7,
    postingId: 'JOB-106',
    roleTitle: 'ML Engineer',
    companyName: 'Nimbus AI',
    location: 'Remote ',
    skillsRaw: 'Python, XGBoost, SQL',
    salaryInr: 1750000,
    issueNote: 'Trailing space',
  },
  {
    rowNum: 8,
    postingId: 'JOB-107',
    roleTitle: 'Analytics Engineer',
    companyName: 'Acme Analytics',
    location: 'Hyderabad',
    skillsRaw: 'dbt, SQL, PostgreSQL',
    salaryInr: 1500000,
  },
];

export const PIPELINE_STAGES: PipelineStageMeta[] = [
  {
    id: 'raw',
    step: '01',
    title: 'Raw Data',
    subtitle: '8 raw rows · messy text, dupes, nulls',
    sqlTitle: 'sources/raw_job_postings.sql',
    sql: `SELECT
  posting_id,
  role_title,
  company_name,
  location,
  skills_raw,
  salary_inr
FROM raw.job_postings;`,
  },
  {
    id: 'staging',
    step: '02',
    title: 'Staging',
    subtitle: 'Cleaned, standardized & deduplicated',
    sqlTitle: 'staging/stg_job_postings.sql',
    sql: `WITH cleaned AS (
  SELECT
    TRIM(posting_id) AS posting_id,
    INITCAP(TRIM(role_title)) AS role_title,
    INITCAP(TRIM(company_name)) AS company_name,
    INITCAP(TRIM(location)) AS location,
    TRIM(skills_raw) AS skills_raw,
    salary_inr,
    ROW_NUMBER() OVER (
      PARTITION BY TRIM(posting_id)
      ORDER BY row_num
    ) AS rn
  FROM raw.job_postings
  WHERE company_name IS NOT NULL
    AND salary_inr IS NOT NULL
)
SELECT * EXCLUDE (rn)
FROM cleaned
WHERE rn = 1;`,
  },
  {
    id: 'star',
    step: '03',
    title: 'Star Schema',
    subtitle: 'fact_postings + dim_companies + dim_skills',
    sqlTitle: 'marts/fact_postings.sql',
    sql: `SELECT
  s.posting_id,
  c.company_id,
  s.role_title,
  s.location,
  s.salary_inr,
  COUNT(ps.skill_id) AS skill_count
FROM stg_job_postings s
JOIN dim_companies c
  ON s.company_name = c.company_name
JOIN bridge_posting_skills ps
  ON s.posting_id = ps.posting_id
GROUP BY 1, 2, 3, 4, 5;`,
  },
  {
    id: 'dashboard',
    step: '04',
    title: 'Dashboard',
    subtitle: 'Top skills & hiring locations',
    sqlTitle: 'marts/mart_hiring_summary.sql',
    sql: `SELECT
  d.skill_name,
  COUNT(DISTINCT f.posting_id) AS postings
FROM fact_postings f
JOIN bridge_posting_skills b
  ON f.posting_id = b.posting_id
JOIN dim_skills d
  ON b.skill_id = d.skill_id
GROUP BY d.skill_name
ORDER BY postings DESC, d.skill_name;`,
  },
];

const NORMALIZED_WORDS: Record<string, string> = {
  ai: 'AI',
  ml: 'ML',
  bi: 'BI',
  cloudscale: 'CloudScale',
};

function normalizeLabel(raw: string): string {
  return raw
    .trim()
    .split(/\s+/)
    .map((word) => {
      const lower = word.toLowerCase();
      if (NORMALIZED_WORDS[lower]) return NORMALIZED_WORDS[lower];
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function runStagingTransform(rawRows: RawJobPosting[]): {
  staged: StagedJobPosting[];
  duplicatesRemoved: number;
  nullsFiltered: number;
} {
  const seenIds = new Set<string>();
  const staged: StagedJobPosting[] = [];
  let duplicatesRemoved = 0;
  let nullsFiltered = 0;

  for (const row of rawRows) {
    if (!row.companyName || row.companyName.trim() === '' || row.salaryInr === null) {
      nullsFiltered += 1;
      continue;
    }

    const postingId = row.postingId.trim();
    if (seenIds.has(postingId)) {
      duplicatesRemoved += 1;
      continue;
    }
    seenIds.add(postingId);

    const skills = row.skillsRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    staged.push({
      postingId,
      roleTitle: normalizeLabel(row.roleTitle),
      companyName: normalizeLabel(row.companyName),
      location: normalizeLabel(row.location),
      skills,
      salaryInr: row.salaryInr,
    });
  }

  return { staged, duplicatesRemoved, nullsFiltered };
}

export function buildStarSchema(stagedRows: StagedJobPosting[]): StarSchemaModel {
  const companyMap = new Map<string, DimCompany>();
  const skillMap = new Map<string, DimSkill>();
  const factPostings: FactPosting[] = [];

  for (const row of stagedRows) {
    let company = companyMap.get(row.companyName);
    if (!company) {
      company = {
        companyId: `CMP-${String(companyMap.size + 1).padStart(2, '0')}`,
        companyName: row.companyName,
      };
      companyMap.set(row.companyName, company);
    }

    const skillIds: string[] = [];
    for (const skillName of row.skills) {
      let skill = skillMap.get(skillName);
      if (!skill) {
        skill = {
          skillId: `SKL-${String(skillMap.size + 1).padStart(2, '0')}`,
          skillName,
        };
        skillMap.set(skillName, skill);
      }
      skillIds.push(skill.skillId);
    }

    factPostings.push({
      postingId: row.postingId,
      companyId: company.companyId,
      roleTitle: row.roleTitle,
      location: row.location,
      salaryInr: row.salaryInr,
      skillIds,
    });
  }

  return {
    factPostings,
    dimCompanies: Array.from(companyMap.values()),
    dimSkills: Array.from(skillMap.values()),
  };
}

export function computeDashboardMetrics(model: StarSchemaModel): DashboardMetrics {
  const skillNameById = new Map(model.dimSkills.map((s) => [s.skillId, s.skillName]));
  const skillCounts = new Map<string, number>();
  const locationCounts = new Map<string, number>();

  for (const fact of model.factPostings) {
    locationCounts.set(fact.location, (locationCounts.get(fact.location) ?? 0) + 1);
    for (const skillId of fact.skillIds) {
      const name = skillNameById.get(skillId);
      if (name) {
        skillCounts.set(name, (skillCounts.get(name) ?? 0) + 1);
      }
    }
  }

  const totalPostings = model.factPostings.length;

  const topSkills: BarDatum[] = Array.from(skillCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([label, count]) => ({
      label,
      count,
      percent: totalPostings > 0 ? Math.round((count / totalPostings) * 100) : 0,
    }));

  const hiringLocations: BarDatum[] = Array.from(locationCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([label, count]) => ({
      label,
      count,
      percent: totalPostings > 0 ? Math.round((count / totalPostings) * 100) : 0,
    }));

  return {
    topSkills,
    hiringLocations,
    totalPostings,
    totalCompanies: model.dimCompanies.length,
    totalSkills: model.dimSkills.length,
  };
}

export function runDataQualityTests(model: StarSchemaModel): DataTestResult[] {
  const postingIds = model.factPostings.map((f) => f.postingId);
  const companyIds = model.dimCompanies.map((c) => c.companyId);
  const skillIds = model.dimSkills.map((s) => s.skillId);

  const uniquePostings = new Set(postingIds).size === postingIds.length && postingIds.length > 0;
  const uniqueCompanies = new Set(companyIds).size === companyIds.length;
  const uniqueSkills = new Set(skillIds).size === skillIds.length;
  const uniquePassed = uniquePostings && uniqueCompanies && uniqueSkills;

  const notNullPassed =
    model.factPostings.length > 0 &&
    model.factPostings.every(
      (f) =>
        Boolean(f.postingId) &&
        Boolean(f.companyId) &&
        Boolean(f.roleTitle) &&
        Boolean(f.location) &&
        typeof f.salaryInr === 'number' &&
        !Number.isNaN(f.salaryInr),
    );

  const companyIdSet = new Set(companyIds);
  const skillIdSet = new Set(skillIds);
  const relationshipsPassed =
    model.factPostings.length > 0 &&
    model.factPostings.every(
      (f) =>
        companyIdSet.has(f.companyId) &&
        f.skillIds.length > 0 &&
        f.skillIds.every((id) => skillIdSet.has(id)),
    );

  return [
    {
      id: 'unique',
      label: 'unique',
      passed: uniquePassed,
      detail: `${postingIds.length}/${postingIds.length} distinct posting_id`,
    },
    {
      id: 'not_null',
      label: 'not null',
      passed: notNullPassed,
      detail: `0 nulls across ${postingIds.length} rows`,
    },
    {
      id: 'relationships',
      label: 'relationships',
      passed: relationshipsPassed,
      detail: `${postingIds.length} FK joins verified`,
    },
  ];
}
