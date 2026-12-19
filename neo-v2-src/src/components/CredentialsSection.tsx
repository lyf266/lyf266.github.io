import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import type { CredentialItem, Language } from '../types/portfolio';

export interface CredentialsSectionProps {
  readonly credentials: readonly CredentialItem[];
  readonly language: Language;
}

const SECTION_COPY = {
  eyebrow: {
    zh: '系统目录 04 · 资质与认证',
    en: 'CATALOGUE 04 · CREDENTIALS & CERTIFICATIONS',
  },
  title: {
    zh: '专业资质与认证',
    en: 'Credentials & Certifications',
  },
  meta: {
    zh: '可在线核验的外部专业认证记录',
    en: 'Verified external specialization records',
  },
  recipientLabel: {
    zh: '持证人',
    en: 'Recipient',
  },
  credentialIdLabel: {
    zh: '核验编号',
    en: 'Credential ID',
  },
  verifyAction: {
    zh: '在线核验凭证',
    en: 'Verify Credential',
  },
} as const;

export function CredentialsSection({
  credentials,
  language,
}: CredentialsSectionProps) {
  const isZh = language === 'zh';

  return (
    <section
      id="credentials"
      className="border-b border-line bg-bg py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              {isZh ? SECTION_COPY.eyebrow.zh : SECTION_COPY.eyebrow.en}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {isZh ? SECTION_COPY.title.zh : SECTION_COPY.title.en}
            </h2>
          </div>
          <p className="font-mono text-xs text-muted">
            {isZh ? SECTION_COPY.meta.zh : SECTION_COPY.meta.en}
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {credentials.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/70 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-accent">
                    <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{isZh ? item.issuer.zh : item.issuer.en}</span>
                  </span>
                  <span className="text-line" aria-hidden="true">
                    &middot;
                  </span>
                  <span className="text-muted">
                    {isZh ? item.date.zh : item.date.en}
                    {item.validUntil
                      ? isZh
                        ? ` 至 ${item.validUntil.zh}`
                        : ` – ${item.validUntil.en}`
                      : ''}
                  </span>
                  <span className="rounded border border-line bg-accent-soft/65 px-2 py-0.5 text-[11px] font-medium text-accent">
                    {isZh ? item.specialization.zh : item.specialization.en}
                  </span>
                </div>

                {item.credentialId ? (
                  <span className="font-mono text-xs text-muted">
                    {isZh
                      ? SECTION_COPY.credentialIdLabel.zh
                      : SECTION_COPY.credentialIdLabel.en}
                    : <span className="text-ink">{item.credentialId}</span>
                  </span>
                ) : item.verificationLabel ? (
                  <span className="font-mono text-xs text-muted">
                    {isZh
                      ? item.verificationLabel.zh
                      : item.verificationLabel.en}
                  </span>
                ) : null}
              </div>

              <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                    {isZh ? item.title.zh : item.title.en}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-muted">
                    {isZh
                      ? SECTION_COPY.recipientLabel.zh
                      : SECTION_COPY.recipientLabel.en}
                    :{' '}
                    <span className="text-ink">
                      {isZh ? item.recipient.zh : item.recipient.en}
                    </span>
                  </p>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                    {isZh ? item.summary.zh : item.summary.en}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.scopeAreas.map((area, idx) => (
                      <span
                        key={`${item.id}-scope-${idx}`}
                        className="rounded border border-line bg-surface-muted/70 px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {isZh ? area.zh : area.en}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0">
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-accent bg-accent-soft/65 px-4 py-2.5 font-mono text-xs font-medium text-accent no-underline transition-colors hover:bg-accent hover:text-bg"
                  >
                    <ShieldCheck
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {isZh
                        ? SECTION_COPY.verifyAction.zh
                        : SECTION_COPY.verifyAction.en}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
