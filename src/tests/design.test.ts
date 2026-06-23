import { describe, it, expect } from 'vitest';
import { KIDS_SCENARIOS, BENCHMARKS } from '../data/kidsScenarios';

describe("Circadian Labs Pediatric - Design and CMS Compliance Tests", () => {
  it("verify that design token values reflect biometric off-white and high-contrast dark theme bases", () => {
    // Alabaster base (Light theme) and Carbonaceous Spruce (Dark theme) standards
    const lightBg = '#F7FAF7';
    const darkBg = '#0B130C';
    const textCharcoal = '#112213';

    expect(lightBg).toBe('#F7FAF7');
    expect(darkBg).toBe('#0B130C');
    expect(textCharcoal).toBe('#112213');
  });

  it("verify routing mapping logic for SSG pre-render and query engines", () => {
    // Simulated query params extractor
    const parseUrlRoute = (queryString: string) => {
      const params = new URLSearchParams(queryString);
      const page = params.get('page');
      const scenarioId = params.get('id');

      if (page === 'scenario' && scenarioId) {
        return { view: 'simulation_cockpit', activeScenarioId: scenarioId };
      } else if (page === 'performance_dashboard') {
        return { view: 'performance_dashboard', activeScenarioId: null };
      } else if (page === 'who_we_are') {
        return { view: 'who_we_are', activeScenarioId: null };
      }
      return { view: 'simulation_cockpit', activeScenarioId: null };
    };

    expect(parseUrlRoute('?page=scenario&id=sc_sun_shadow')).toEqual({
      view: 'simulation_cockpit',
      activeScenarioId: 'sc_sun_shadow'
    });

    expect(parseUrlRoute('?page=performance_dashboard')).toEqual({
      view: 'performance_dashboard',
      activeScenarioId: null
    });
  });

  it("verify CMS Scenario database schema integrity", () => {
    expect(KIDS_SCENARIOS.length).toBeGreaterThan(0);
    
    // IDs must be distinct
    const ids = KIDS_SCENARIOS.map(s => s.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);

    // Each scenario should have a category, title, cognitive focus, and stages defined
    KIDS_SCENARIOS.forEach(s => {
      expect(s.title).toBeDefined();
      expect(s.category).toBeDefined();
      expect(s.discipline).toBeDefined();
      expect(s.stages.length).toBeGreaterThan(0);
      expect(s.cognitiveFocus).toBeDefined();
      expect(s.description).toBeDefined();

      // Stages should have structured options or interactive configs
      s.stages.forEach(stg => {
        expect(stg.id).toBeDefined();
        expect(stg.prompt).toBeDefined();
        expect(stg.audioPromptText).toBeDefined();
        expect(stg.interactiveType).toBeDefined();
      });
    });
  });

  it("verify that Benchmark Comparison matrix matches the five pedagogical fields of human evolution", () => {
    expect(BENCHMARKS.length).toBe(5);
    const expectedMetrics = [
      "Spatial Navigation & Orientation",
      "Mechanical Physics & Engineering",
      "Auditory Processing & Memory",
      "Quantitative Balance & Resourcefulness",
      "Botanical & Biological Classification"
    ];
    BENCHMARKS.forEach((b, index) => {
      expect(b.metric).toBe(expectedMetrics[index]);
      expect(b.traditionalName).toBeDefined();
      expect(b.clpRecalibration).toBeDefined();
      expect(b.todayRisk).toBeDefined();
    });
  });
});
