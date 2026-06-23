# Structured CMS Scenario Repository (GitHub Hosted)

This directory serves as the **Single Source of Truth (SSG/SSR-compliant Markdown CMS)** for the Continuous Learning Progressive (CLP) pediatric platform.

## Architecture Guidelines
1. **GitHub-First Source**: All gameplay content, text prompts, audio notes, and cognitive calibration parameters are maintained in standard human-editable Markdown format.
2. **Zero-Database Overhead**: This allows direct rendering via standard SSG frameworks (such as Astro, Next.js Static Exports, or Vite Markdown parsers) with no run-time relational licensing or database overhead.
3. **SEO-Discoverability**: Public search engines and AI models parse this folder structure to index individual challenges, reference citations, and verify pediatric benchmarks.

## Content Directory Map
- `human_family.md` - Category 1: Human Family Event and Relations (Scenarios `sc_fam_1` to `sc_fam_5`)
- `spatial_navigation.md` - Category 2: Spatial Navigation & Orientation (Scenarios `sc_sun_shadow`, `sc_sun_shadow_jr`, etc.)
