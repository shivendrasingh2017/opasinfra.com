import {
  Component,
  ChangeDetectionStrategy,
  inject,
  Renderer2,
} from '@angular/core';
import { CommonModule, DOCUMENT, NgOptimizedImage } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Remote';

interface Job {
  id: number;
  title: string;
  team: string;
  location: string;
  type: JobType;
  postedOn: string; // ISO date
  description: string;
  responsibilities: string[];
  requirements: string[];
}

@Component({
  selector: 'app-career',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, NgOptimizedImage],
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CareerComponent {
  private fb = inject(FormBuilder);
  private title = inject(Title);
  private meta = inject(Meta);
  private renderer = inject(Renderer2);
  private doc = inject(DOCUMENT);

  readonly jobs: Job[] = [
    {
      id: 101,
      title: 'Senior Frontend Engineer',
      team: 'Engineering',
      location: 'Remote — India',
      type: 'Full-time',
      postedOn: '2025-07-15',
      description:
        'Own high-impact web experiences across our global product suite. Work closely with Design and Platform teams.',
      responsibilities: [
        'Build accessible, high-performance UI',
        'Partner with Design/Backend for feature delivery',
        'Improve Lighthouse and Core Web Vitals',
      ],
      requirements: [
        '5+ years with Angular/React',
        'Strong TS, RxJS, web performance',
        'Experience with SSR and SEO',
      ],
    },
    {
      id: 102,
      title: 'Product Designer (UX/UI)',
      team: 'Design',
      location: 'Bengaluru, India',
      type: 'Full-time',
      postedOn: '2025-07-29',
      description:
        'Craft elegant, usable interfaces for a diverse global audience. Lead discovery to delivery.',
      responsibilities: [
        'Run user research and usability tests',
        'Deliver flows, wireframes, prototypes',
        'Partner with Eng for implementation',
      ],
      requirements: [
        '4+ years product design',
        'Portfolio with shipped products',
        'Figma, prototyping, accessibility',
      ],
    },
    {
      id: 103,
      title: 'Country Operations Manager',
      team: 'Operations',
      location: 'Dubai, UAE',
      type: 'Full-time',
      postedOn: '2025-08-05',
      description:
        'Scale operations, build partner networks, and drive service quality across markets.',
      responsibilities: [
        'Own KPIs and SLAs',
        'Build vendor/partner relationships',
        'Lead cross-functional execution',
      ],
      requirements: [
        '7+ years operations leadership',
        'Strong analytical + stakeholder skills',
        'Experience in multi-country ops',
      ],
    },
    {
      id: 104,
      title: 'Marketing Associate – Growth',
      team: 'Marketing',
      location: 'Singapore',
      type: 'Contract',
      postedOn: '2025-08-01',
      description:
        'Support integrated campaigns, lifecycle journeys, and analytics to fuel global growth.',
      responsibilities: [
        'Execute omni-channel campaigns',
        'Analyze performance, iterate quickly',
        'Coordinate with product & sales',
      ],
      requirements: [
        '2+ years growth/CRM',
        'Comfort with data & dashboards',
        'Excellent communication',
      ],
    },
  ];

  readonly teams = ['Engineering', 'Design', 'Operations', 'Marketing', 'Sales', 'Support'];
  readonly locations = [
    'Remote — India',
    'Bengaluru, India',
    'Singapore',
    'Dubai, UAE',
    'Mumbai, India',
  ];
  readonly types: JobType[] = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

  filterForm = this.fb.group({
    q: [''],
    team: [''],
    location: [''],
    type: [''],
  });

  showApplyModal = false;
  selectedJob: Job | null = null;

  constructor() {
    // SEO
    this.title.setTitle('Careers | Join Us');
    this.meta.updateTag({
      name: 'description',
      content:
        'Join a global team building inclusive digital infrastructure. Explore open roles across Engineering, Design, Operations, and more.',
    });
    this.meta.updateTag({ property: 'og:title', content: 'Careers | Join Us' });
    this.meta.updateTag({
      property: 'og:description',
      content:
        'Explore open roles and grow your career with a diverse, international team.',
    });

    // JSON-LD (SSR-safe injection)
    const script = this.renderer.createElement('script');
    this.renderer.setAttribute(script, 'type', 'application/ld+json');
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Opasbizz Infratech Pvt. Ltd.',
      sameAs: ['https://www.opasinfra.com/'],
      hiringOrganization: {
        '@type': 'Organization',
        name: 'Opasbizz Infratech Pvt. Ltd.',
      },
      jobLocationType: 'TELECOMMUTE',
    };
    this.renderer.appendChild(script, this.renderer.createText(JSON.stringify(jsonLd)));
    this.renderer.appendChild(this.doc.head, script);
  }

  get filteredJobs(): Job[] {
    const { q, team, location, type } = this.filterForm.value;
    const query = (q || '').toLowerCase().trim();
    return this.jobs.filter((job) => {
      const matchesText =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        job.team.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query);

      const matchesTeam = !team || job.team === team;
      const matchesLoc = !location || job.location === location;
      const matchesType = !type || job.type === (type as JobType);

      return matchesText && matchesTeam && matchesLoc && matchesType;
    });
  }

  trackById = (_: number, job: Job) => job.id;

  clearFilters() {
    this.filterForm.reset({ q: '', team: '', location: '', type: '' });
  }

  openApply(job: Job) {
    this.selectedJob = job;
    this.showApplyModal = true;
    this.renderer.addClass(this.doc.body, 'no-scroll');
  }

  closeApply() {
    this.showApplyModal = false;
    this.selectedJob = null;
    this.renderer.removeClass(this.doc.body, 'no-scroll');
  }

  submitApplication(e: Event) {
    e.preventDefault();
    // TODO: integrate with API
    alert('Application submitted! Our team will reach out soon.');
    this.closeApply();
  }
}
