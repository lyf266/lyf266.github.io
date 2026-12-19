import type { CredentialItem } from '../types/portfolio';

export const CREDENTIALS_DATA: readonly CredentialItem[] = [
  {
    id: 'sap-certified-joule-studio-developer',
    title: {
      zh: 'SAP 认证 Joule Studio 开发者 (SAP Certified - Joule Studio Developer)',
      en: 'SAP Certified - Joule Studio Developer',
    },
    issuer: {
      zh: 'SAP (via Credly)',
      en: 'SAP (via Credly)',
    },
    specialization: {
      zh: '开发者认证',
      en: 'Developer Certification',
    },
    recipient: {
      zh: 'Yaofei Li (李耀飞)',
      en: 'Yaofei Li',
    },
    date: {
      zh: '2026-12-19',
      en: 'Dec 19, 2026',
    },
    validUntil: {
      zh: '2027-12-20',
      en: 'Dec 20, 2027',
    },
    verificationLabel: {
      zh: 'Credly 在线核验',
      en: 'Verified on Credly',
    },
    verifyUrl: 'https://www.credly.com/badges/b532c8b2-f927-4272-b879-9223d7886890',
    summary: {
      zh: '验证 SAP Joule Studio 开发者角色所需的核心技术能力与原理理解，聚焦企业级 AI 智能体与技能（Agent / Skill）开发。',
      en: 'Validates core technical skills and understanding required of the SAP Joule Studio Developer profile, focused on enterprise AI agent and skill development.',
    },
    scopeAreas: [
      { zh: 'SAP Joule Studio', en: 'SAP Joule Studio' },
      { zh: '企业级 AI Agent', en: 'Enterprise AI Agents' },
      { zh: '技能开发', en: 'Skill Development' },
      { zh: 'Credly · SAP', en: 'Credly · SAP' },
    ],
  },
  {
    id: 'google-ai-professional-certificate',
    title: {
      zh: 'Google AI 专业认证 (Google AI Professional Certificate)',
      en: 'Google AI Professional Certificate',
    },
    issuer: {
      zh: 'Google (via Coursera)',
      en: 'Google (via Coursera)',
    },
    specialization: {
      zh: '8 门课程专项认证',
      en: '8-Course Specialization',
    },
    recipient: {
      zh: 'Yaofei Li (李耀飞)',
      en: 'Yaofei Li',
    },
    date: {
      zh: '2026-12-16',
      en: 'Dec 16, 2026',
    },
    credentialId: 'JXMIRE6NW726',
    verifyUrl: 'https://coursera.org/verify/professional-cert/JXMIRE6NW726',
    summary: {
      zh: '系统完成涵盖数据分析、研究洞察、专业写作与沟通，以及 AI 应用构建与部署的 8 门应用课程，聚焦将大模型工作流、结构化提示词约束与自动化工具落地至工程开发与研究场景。',
      en: 'Completed the 8-course applied AI specialization across Data Analysis, Research & Insights, Writing & Communication, and App Building & Deployment—focused on structured LLM workflows, prompt constraints, and production tooling.',
    },
    scopeAreas: [
      { zh: '数据分析', en: 'Data Analysis' },
      { zh: '研究洞察', en: 'Research & Insights' },
      { zh: '写作与沟通', en: 'Writing & Communication' },
      { zh: '应用构建与部署', en: 'App Building & Deployment' },
    ],
  },
];
