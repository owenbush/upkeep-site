// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The docs under src/content/docs/{guide,reference} are NOT authored
// here — `npm run sync` pulls them from the upkeep repository, where they sit
// beside the code they describe. See scripts/sync-docs.mjs.
export default defineConfig({
  site: 'https://upkeep.owenbush.dev',
  integrations: [
    starlight({
      title: 'Upkeep',
      description:
        'A maintenance orchestrator CLI for contributed Drupal modules: every open contribution, ' +
        'checked in an isolated environment, merged one deliberate approval at a time.',
      customCss: ['./src/styles/upkeep.css'],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/owenbush/upkeep' },
      ],
      editLink: {
        // Straight to the source of truth, not to this repository.
        baseUrl: 'https://github.com/owenbush/upkeep/edit/main/docs/',
      },
      sidebar: [
        {
          label: 'Getting started',
          items: [
            { label: 'Install', slug: 'guide/install' },
            { label: 'GitLab token', slug: 'guide/gitlab-token' },
            { label: 'Set up a cockpit', slug: 'guide/cockpit' },
            { label: 'Base artifacts', slug: 'guide/base-artifacts' },
            { label: 'Publishing: issue forks and SSH', slug: 'guide/publishing' },
          ],
        },
        {
          label: 'Daily flow',
          items: [
            { label: 'Which command do I want?', slug: 'guide/which-command' },
            { label: 'The dashboard', slug: 'guide/dashboard' },
            { label: 'Work on an issue', slug: 'guide/issue-loop' },
            { label: "Work on somebody else's MR", slug: 'guide/taking-over-an-mr' },
            { label: 'Patch contributions', slug: 'guide/patches' },
            { label: 'Running checks', slug: 'guide/checks' },
            { label: 'Review a merge request', slug: 'guide/reviewing-an-mr' },
            { label: 'Review, merge and release', slug: 'guide/review-and-merge' },
            { label: 'Working in an environment', slug: 'guide/environments' },
            { label: 'Fixtures', slug: 'guide/fixtures' },
            { label: 'Agents', slug: 'guide/agents' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Every command', slug: 'reference/commands' },
            { label: 'Exit codes', slug: 'reference/exit-codes' },
            { label: 'Structured output', slug: 'reference/json' },
            { label: 'Disk housekeeping', slug: 'reference/disk' },
            { label: 'Upgrading a cockpit', slug: 'reference/upgrading' },
            { label: 'Where drupalorg-cli is used', slug: 'reference/drupalorg-cli' },
          ],
        },
      ],
    }),
  ],
});
