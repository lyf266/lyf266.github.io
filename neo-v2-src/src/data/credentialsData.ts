import type { CredentialItem } from '../types/portfolio';

export const CREDENTIALS_DATA: readonly CredentialItem[] = [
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
