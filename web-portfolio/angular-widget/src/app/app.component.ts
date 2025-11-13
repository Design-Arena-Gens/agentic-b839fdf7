import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  company: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
}

interface Project {
  name: string;
  description: string;
  tech: string[];
  link: string;
}

@Component({
  selector: 'developer-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly years = 3;
  readonly name = 'Avery Chen';
  readonly title = 'Senior Frontend Developer';
  readonly location = 'Remote · Singapore Standard Time';
  readonly mission =
    'Crafting reliable design systems and frontends that scale gracefully across React and Angular ecosystems.';

  readonly focusAreas = [
    { title: 'Design Systems', description: 'Composable component libraries, accessibility, theming, tokens.' },
    { title: 'Performance', description: 'Progressive rendering strategies, bundle slicing, Core Web Vitals.' },
    { title: 'Delivery', description: 'CI/CD automation, Vercel deployments, living documentation.' }
  ];

  readonly experiences: Experience[] = [
    {
      company: 'FinSight',
      role: 'Frontend Engineer',
      period: '2023 — Present',
      summary:
        'Led the rebuild of the analytics suite in Next.js with Angular microfrontends, cutting feature delivery time by 35%.',
      stack: ['Next.js', 'Angular Elements', 'Nx', 'Tailwind']
    },
    {
      company: 'Nova Retail',
      role: 'UI Engineer',
      period: '2022 — 2023',
      summary:
        'Implemented a federated design system consumed by both Angular and React storefronts serving 4M MAU.',
      stack: ['Storybook', 'NgRx', 'React Query', 'Cypress']
    },
    {
      company: 'BrightLabs',
      role: 'Frontend Developer',
      period: '2021 — 2022',
      summary:
        'Delivered marketing automation dashboards with reusable data visualization primitives.',
      stack: ['Angular', 'D3.js', 'RxJS', 'Jest']
    }
  ];

  readonly projects: Project[] = [
    {
      name: 'Pulse UI Kit',
      description: 'A cross-framework component kit powered by Web Components with design tokens synced to Figma.',
      tech: ['Stencil', 'Storybook', 'Chromatic'],
      link: 'https://github.com/example/pulse-ui'
    },
    {
      name: 'Velocity Monitor',
      description: 'Automated dashboards that surface delivery KPIs from GitHub and Linear in real-time.',
      tech: ['Next.js', 'Turborepo', 'Supabase'],
      link: 'https://github.com/example/velocity-monitor'
    },
    {
      name: 'Atlas Analytics',
      description: 'Composable Angular visualizations for high-frequency trading desks with live aggregation.',
      tech: ['Angular', 'RxJS', 'AG Grid'],
      link: 'https://github.com/example/atlas-analytics'
    }
  ];

  readonly socialLinks = [
    { label: 'Portfolio', url: '#react-showcase' },
    { label: 'GitHub', url: 'https://github.com/example' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/example' }
  ];

  readonly highlightIndex = signal(0);
  readonly currentExperience = computed(() => this.experiences[this.highlightIndex()]);

  cycleExperience(): void {
    this.highlightIndex.update((index) => (index + 1) % this.experiences.length);
  }
}
