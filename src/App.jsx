import React, { useState } from 'react';
import About from './components/About';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import Contact from './components/Contact';
import CraftLab from './components/CraftLab';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Strengths from './components/Strengths';
import { projects } from './data/projects';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [unlockedIds, setUnlockedIds] = useState(() => new Set());

  const activeCaseStudy = projects.find((item) => item.id === selectedProjectId) || null;

  const handleUnlockProject = (projectId) => {
    setUnlockedIds((prev) => {
      const next = new Set(prev);
      next.add(projectId);
      return next;
    });
  };

  return (
    <>
      <Header />
      <Hero />
      <main>
        <About />
        <Projects
          onOpenProject={(project) => setSelectedProjectId(project.id)}
          unlockedIds={unlockedIds}
        />
        <CraftLab />
        <Strengths />
        <Contact />
      </main>
      <CaseStudyDrawer
        project={activeCaseStudy}
        projects={projects}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={(nextId) => setSelectedProjectId(nextId)}
        unlockedIds={unlockedIds}
        onUnlock={handleUnlockProject}
      />
    </>
  );
}
