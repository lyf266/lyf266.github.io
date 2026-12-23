import type { CredentialItem } from '../types/portfolio';

export const CREDENTIALS_DATA: readonly CredentialItem[] = [
  {
    id: 'oracle-agentic-ai-foundations-associate',
    title: {
      zh: 'Oracle Agentic AI 基础认证 (Agentic AI Certified Foundations Associate)',
      en: 'Agentic AI Certified Foundations Associate',
    },
    issuer: {
      zh: 'Oracle (Oracle University)',
      en: 'Oracle (Oracle University)',
    },
    specialization: {
      zh: '基础认证',
      en: 'Foundations Certification',
    },
    recipient: {
      zh: 'Yaofei Li (李耀飞)',
      en: 'Yaofei Li',
    },
    date: {
      zh: '2026-12-23',
      en: 'Dec 23, 2026',
    },
    validUntil: {
      zh: '2028-12-23',
      en: 'Dec 23, 2028',
    },
    verificationLabel: {
      zh: 'Oracle 在线核验',
      en: 'Verified on Oracle',
    },
    verifyUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=89C9BA457DCFE9AB5FA0183D37490CF8C72B0DDD6ACAC49B354B4111B3BCBC6A',
    summary: {
      zh: '覆盖 AI 智能体核心原理与实战构建，包括从零搭建 Agent、LangChain、OpenAI Agents SDK、真实 MCP 服务器集成，以及 OCI Enterprise AI Agents 与 Oracle AI Database 智能体能力。',
      en: 'Covers core AI agent principles and hands-on implementation—building agents from scratch, LangChain, OpenAI Agents SDK, real MCP server integration, OCI Enterprise AI Agents, and agentic AI features in Oracle AI Database.',
    },
    scopeAreas: [
      { zh: 'AI Agent 核心原理', en: 'Core AI Agent Concepts' },
      { zh: 'LangChain', en: 'LangChain' },
      { zh: 'OpenAI Agents SDK', en: 'OpenAI Agents SDK' },
      { zh: 'MCP 协议', en: 'Model Context Protocol' },
      { zh: 'OCI Enterprise AI Agents', en: 'OCI Enterprise AI Agents' },
      { zh: 'Oracle AI Database', en: 'Oracle AI Database' },
    ],
  },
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
