import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Title, Meta, DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface BuildingProject {
  id: string;
  title: string;
  type: 'Industrial' | 'Commercial' | 'Residential' | 'Mixed-Use' | 'Institutional';
  location: string;
  floors: number;
  builtUpAreaSqm: number;
  client: string;
  architect: string;
  contractor: string;
  status: 'Planning' | 'Under Construction' | 'Completed';
  started: string;         // YYYY-MM
  completion: string;      // YYYY-MM or 'TBD'
  description: string;
  highlights: string[];
  images: string[];        // 5 images
  mapEmbedUrl: string;     // OSM/Google style embed (we sanitize below)
  tags: string[];
}

@Component({
  selector: 'app-building-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './building-project.component.html',
  styleUrls: ['./building-project.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BuildingProjectComponent implements OnInit, OnDestroy {
  private title = inject(Title);
  private meta = inject(Meta);
  private sanitizer = inject(DomSanitizer);

  // single hero/gallery image path as requested
  private heroImg = '/assets/projects/complete/pro_8.avif';
  
  private heroImg1 = '/assets/projects/complete/pro_6.avif';
  
  private heroImg2 = '/assets/projects/complete/pro_7.avif';
  private heroImg3 = '/assets/projects/complete/pro_6.avif';
  
  

  project = signal<BuildingProject>({
    id: 'industrious-park-01',
    title: 'Industrious Park – Phase 1',
    type: 'Industrial',
    location: 'Sanand, Gujarat, India',
    floors: 6,
    builtUpAreaSqm: 185000,
    client: 'Opas Infra Industrial',
    architect: 'Axis Studio',
    contractor: 'Opas Infra EPC',
    status: 'Under Construction',
    started: '2025-01',
    completion: '2026-09',
    description:
      'A next-gen industrial complex engineered for high throughput and sustainability—optimised structural grids, dock-high bays, advanced MEP, and scalable utilities with green building features.',
    highlights: [
      'Pre-engineered steel + PT slabs',
      'ESG-ready: 40% water reuse, >20% energy savings',
      '15m clear height, wide-span bays',
      'Smart BMS, addressable fire alarm',
      'Dedicated truck loops and staging'
    ],
    images: [this.heroImg2, this.heroImg1, this.heroImg, this.heroImg3, this.heroImg],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=72.25%2C22.90%2C72.55%2C23.15&layer=mapnik&marker=23.02%2C72.40',
    tags: ['Industrial', 'Sustainability', 'High-Clearance']
  },
);

  // gallery state
  currentImageIndex = signal<number>(0);
  private intervalId: any = null;

  // sanitized map URL (fixes NG0904 unsafe resource URL)
  safeMapUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.project().mapEmbedUrl)
  );

  // formatters
  builtUpArea = computed(() =>
    new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(this.project().builtUpAreaSqm)
  );

  ngOnInit(): void {
    // SEO (indexable)
    this.title.setTitle(`${this.project().title} | Building Projects | Opasbizz Infratech Pvt. Ltd.`);
    this.meta.updateTag({
      name: 'description',
      content: `${this.project().title} – ${this.project().type} development in ${this.project().location}. Floors: ${this.project().floors}, Built-up: ${this.builtUpArea()} sqm.`
    });
    this.meta.updateTag({ name: 'robots', content: 'index,follow' });

    // lightweight auto-rotate gallery
    this.intervalId = setInterval(() => this.nextImage(), 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  prevImage() {
    const total = this.project().images.length;
    this.currentImageIndex.update(i => (i - 1 + total) % total);
  }
  nextImage() {
    const total = this.project().images.length;
    this.currentImageIndex.update(i => (i + 1) % total);
  }
  goToImage(i: number) { this.currentImageIndex.set(i); }

  trackByIndex = (_: number, __: unknown) => _;
}
