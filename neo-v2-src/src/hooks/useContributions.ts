import { useEffect, useState } from 'react';
import type {
  ContributionData,
  ContributionDay,
  ContributionLevel,
  ContributionWeek,
} from '../types/portfolio';

const DEFAULT_CONTRIBUTIONS_URL = '../data/github-contributions.json';

const VALID_LEVELS: ReadonlySet<string> = new Set<ContributionLevel>([
  'NONE',
  'FIRST_QUARTILE',
  'SECOND_QUARTILE',
  'THIRD_QUARTILE',
  'FOURTH_QUARTILE',
]);

function createFallbackContributions(): ContributionData {
  const weeks: ContributionWeek[] = [];
  const totalWeeks = 52;
  const end = new Date(Date.UTC(2026, 11, 1));
  const start = new Date(end.getTime() - (totalWeeks * 7 - 1) * 86_400_000);

  for (let w = 0; w < totalWeeks; w += 1) {
    const days: ContributionDay[] = [];
    for (let d = 0; d < 7; d += 1) {
      const date = new Date(start.getTime() + (w * 7 + d) * 86_400_000);
      days.push({
        date: date.toISOString().slice(0, 10),
        contributionCount: 0,
        contributionLevel: 'NONE',
        weekday: date.getUTCDay(),
      });
    }
    weeks.push({ contributionDays: days });
  }

  return {
    totalContributions: 0,
    weeks,
  };
}

const FALLBACK_CONTRIBUTIONS: ContributionData = createFallbackContributions();

function isContributionDay(value: unknown): value is ContributionDay {
  if (typeof value !== 'object' || value === null) return false;
  const day = value as Record<string, unknown>;
  return (
    typeof day.date === 'string' &&
    typeof day.contributionCount === 'number' &&
    typeof day.contributionLevel === 'string' &&
    VALID_LEVELS.has(day.contributionLevel) &&
    typeof day.weekday === 'number'
  );
}

function isContributionData(value: unknown): value is ContributionData {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  if (
    typeof record.totalContributions !== 'number' ||
    !Array.isArray(record.weeks)
  ) {
    return false;
  }

  return record.weeks.every((week) => {
    if (typeof week !== 'object' || week === null) return false;
    const w = week as Record<string, unknown>;
    return (
      Array.isArray(w.contributionDays) &&
      w.contributionDays.every(isContributionDay)
    );
  });
}

export interface UseContributionsResult {
  readonly data: ContributionData;
  readonly loading: boolean;
  readonly error: string | null;
  readonly isFallback: boolean;
}

export function useContributions(
  url: string = DEFAULT_CONTRIBUTIONS_URL,
): UseContributionsResult {
  const [data, setData] = useState<ContributionData>(FALLBACK_CONTRIBUTIONS);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isFallback, setIsFallback] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function load() {
      setLoading(true);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const json: unknown = await response.json();
        if (!isContributionData(json)) {
          throw new Error('Invalid contribution payload schema');
        }
        if (active) {
          setData(json);
          setError(null);
          setIsFallback(false);
        }
      } catch (err) {
        if (!active || controller.signal.aborted) {
          return;
        }
        setData(FALLBACK_CONTRIBUTIONS);
        setError(err instanceof Error ? err.message : 'Failed to load contributions');
        setIsFallback(true);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [url]);

  return {
    data,
    loading,
    error,
    isFallback,
  };
}
