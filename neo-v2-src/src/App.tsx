import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArchitectureDrawer } from './components/ArchitectureDrawer';
import { CompactArchiveTable } from './components/CompactArchiveTable';
import { ContributionHeatmap } from './components/ContributionHeatmap';
import { CredentialsSection } from './components/CredentialsSection';
import { FlagshipSystemsList } from './components/FlagshipSystemsList';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { TopNavBar } from './components/TopNavBar';
import { ARCHITECTURE_DIAGRAMS } from './data/architectureDiagrams';
import { CREDENTIALS_DATA } from './data/credentialsData';
import { PROJECTS_DATA } from './data/projectsData';
import { useContributions } from './hooks/useContributions';
import { useLanguage } from './hooks/useLanguage';
import { useProjectFilter } from './hooks/useProjectFilter';
import { useTheme } from './hooks/useTheme';
import type { Language, ProjectItem, Theme } from './types/portfolio';

export interface AppProps {
  readonly initialLanguage?: Language;
  readonly initialTheme?: Theme;
}

export function App({
  initialLanguage = 'zh',
  initialTheme = 'light',
}: AppProps) {
  const { language, toggleLanguage } = useLanguage(initialLanguage);
  const { theme, toggleTheme } = useTheme(initialTheme);
  const {
    data: contributions,
    loading: contributionsLoading,
    isFallback: contributionsFallback,
    error: contributionsError,
  } = useContributions();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const flagshipProjects = useMemo(
    () => PROJECTS_DATA.filter((project) => project.tier === 'flagship'),
    [],
  );

  const compactProjects = useMemo(
    () => PROJECTS_DATA.filter((project) => project.tier !== 'flagship'),
    [],
  );

  const {
    category,
    setCategory,
    query,
    setQuery,
    filteredProjects,
    counts,
  } = useProjectFilter(compactProjects, 'all');

  useEffect(() => {
    document.title =
      language === 'zh'
        ? '李耀飞 F1are · 工程系统图谱'
        : 'Yaofei Li (F1are) · System Atlas';
  }, [language]);

  const handleExploreSystems = useCallback(() => {
    const el = document.getElementById('flagship');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const activeDiagram = useMemo(() => {
    if (!selectedProject?.diagramId) return undefined;
    return ARCHITECTURE_DIAGRAMS[selectedProject.diagramId];
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <TopNavBar
        language={language}
        theme={theme}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HeroSection
          language={language}
          onExploreSystems={handleExploreSystems}
        />

        <FlagshipSystemsList
          projects={flagshipProjects}
          language={language}
          selectedProjectId={selectedProject?.id ?? null}
          onSelectProject={handleSelectProject}
        />

        <CompactArchiveTable
          projects={filteredProjects}
          language={language}
          category={category}
          counts={counts}
          query={query}
          onCategoryChange={setCategory}
          onQueryChange={setQuery}
          onSelectProject={handleSelectProject}
        />

        <ContributionHeatmap
          data={contributions}
          language={language}
          loading={contributionsLoading}
          isFallback={contributionsFallback}
          error={contributionsError}
        />

        <CredentialsSection
          credentials={CREDENTIALS_DATA}
          language={language}
        />
      </main>

      <FooterSection language={language} />

      <ArchitectureDrawer
        project={selectedProject}
        diagram={activeDiagram}
        language={language}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}

export default App;
