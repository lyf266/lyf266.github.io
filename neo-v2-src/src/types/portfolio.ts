export type Language = 'zh' | 'en';

export type Theme = 'light' | 'dark';

export interface BilingualText {
  readonly zh: string;
  readonly en: string;
}

export type ProjectCategory = 'all' | 'ai' | 'linux' | 'web' | 'data' | 'archived';

export type ProjectTier = 'flagship' | 'tool' | 'archived';

export interface MiniFlowStep {
  readonly label: BilingualText;
  readonly kind?: 'input' | 'process' | 'output';
}

export type FlowIconKey =
  | 'activity'
  | 'book-open'
  | 'bot'
  | 'brain'
  | 'calculator'
  | 'cpu'
  | 'database'
  | 'eye'
  | 'file-text'
  | 'filter'
  | 'git-branch'
  | 'globe'
  | 'keyboard'
  | 'layers'
  | 'lock'
  | 'mic'
  | 'network'
  | 'radio'
  | 'server'
  | 'shield'
  | 'sliders'
  | 'terminal'
  | 'waveform'
  | 'workflow'
  | (string & {});

export interface FlowArtifact {
  readonly label: BilingualText;
  readonly language: string;
  readonly code: string;
}

export interface FlowNode {
  readonly id: string;
  readonly col: number;
  readonly row: number;
  readonly layer: BilingualText;
  readonly iconKey: FlowIconKey;
  readonly title: BilingualText;
  readonly summary: BilingualText;
  readonly detail: BilingualText;
  readonly realArtifact: FlowArtifact;
}

export type FlowEdgeKind = 'primary' | 'branch' | 'feedback';

export interface FlowEdge {
  readonly from: string;
  readonly to: string;
  readonly label?: BilingualText;
  readonly kind: FlowEdgeKind;
}

export interface FlowLayer {
  readonly id: string;
  readonly label: BilingualText;
  readonly colStart: number;
  readonly colSpan: number;
}

export interface FlagshipDiagram {
  readonly projectId: string;
  readonly title: BilingualText;
  readonly subtitle: BilingualText;
  readonly schematicId: string;
  readonly columns: number;
  readonly rows: number;
  readonly layers?: readonly FlowLayer[];
  readonly nodes: readonly FlowNode[];
  readonly edges: readonly FlowEdge[];
}

export interface ProjectLink {
  readonly label: BilingualText;
  readonly url: string;
  readonly kind: 'github' | 'demo' | 'docs' | 'external';
}

export interface ProjectDetailRow {
  readonly label: BilingualText;
  readonly value: BilingualText;
}

export interface ProjectItem {
  readonly id: string;
  readonly index?: string;
  readonly tier: ProjectTier;
  readonly categories: readonly Exclude<ProjectCategory, 'all'>[];
  readonly title: BilingualText;
  readonly summary: BilingualText;
  readonly tags: readonly string[];
  readonly miniFlow: readonly [BilingualText, BilingualText, BilingualText];
  readonly links: readonly ProjectLink[];
  readonly detailRows: readonly ProjectDetailRow[];
  readonly specs?: readonly ProjectDetailRow[];
  readonly diagramId?: string;
}

export type ContributionLevel =
  | 'NONE'
  | 'FIRST_QUARTILE'
  | 'SECOND_QUARTILE'
  | 'THIRD_QUARTILE'
  | 'FOURTH_QUARTILE';

export interface ContributionDay {
  readonly date: string;
  readonly contributionCount: number;
  readonly contributionLevel: ContributionLevel;
  readonly weekday: number;
}

export interface ContributionWeek {
  readonly contributionDays: readonly ContributionDay[];
}

export interface ContributionData {
  readonly totalContributions: number;
  readonly weeks: readonly ContributionWeek[];
}

export interface CredentialItem {
  readonly id: string;
  readonly title: BilingualText;
  readonly issuer: BilingualText;
  readonly specialization: BilingualText;
  readonly recipient: BilingualText;
  readonly date: BilingualText;
  readonly validUntil?: BilingualText;
  readonly credentialId?: string;
  readonly verificationLabel?: BilingualText;
  readonly verifyUrl: string;
  readonly summary: BilingualText;
  readonly scopeAreas: readonly BilingualText[];
}
