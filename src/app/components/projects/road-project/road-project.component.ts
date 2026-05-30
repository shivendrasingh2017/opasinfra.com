import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';

import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

type LaneType = 4 | 6 | 8;

interface RoadProject {
  id: string;
  title: string;
  lanes: LaneType;
  location: string;
  lengthKm: number;
  client: string;
  contractor: string;
  status: 'Planning' | 'Under Construction' | 'Completed';
  description: string;
  images: string[];            // 5–6 images
  mapEmbedUrl: string;         // lazy-loaded iframe src
  tags: string[];
}

@Component({
  selector: 'app-road-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './road-project.component.html',
  styleUrls: ['./road-project.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoadProjectComponent implements OnInit, OnDestroy {
  // …inside your component class
private sanitizer = inject(DomSanitizer);
  private title = inject(Title);
  private meta = inject(Meta);

  // Demo image path (you can diversify later)
  private baseImg = 'assets/home_image/project_image/ongoing_expressway.jpg';

  // Projects dataset
  projects = signal<RoadProject[]>([
    {
      id: 'delhi-agra-e-way',
      title: 'Delhi–Agra Expressway',
      lanes: 6,
      location: 'Delhi & Uttar Pradesh, India',
      lengthKm: 165.0,
      client: 'NHAI',
      contractor: 'Opas Infra JV',
      status: 'Under Construction',
      description:
        'High-speed corridor engineered for safer, faster travel with modern interchanges, smart tolling, and robust drainage. The scope includes major bridges, flyovers, and service lanes with strict environmental compliance.',
      images: ["/assets/projects/complete/pro_9.avif"],
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=77.0%2C27.0%2C78.5%2C28.9&layer=mapnik&marker=27.90%2C77.50',
      tags: ['Expressway', '6-lane', 'North India'],
    },
    {
      id: 'ganga-bridge-corridor',
      title: 'Ganga Bridge Corridor',
      lanes: 4,
      location: 'Patna, Bihar, India',
      lengthKm: 32.4,
      client: 'Bihar State Road Dev. Corp.',
      contractor: 'Opas Infra EPC',
      status: 'Under Construction',
      description:
        'Strategic 4-lane corridor with a signature bridge over the Ganga. Includes river training works, approach roads, and seismic-compliant piers with advanced monitoring.',
      images: ['/assets/projects/complete/pro_4.avif'],
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=85.00%2C25.50%2C85.25%2C25.70&layer=mapnik&marker=25.62%2C85.12',
      tags: ['Bridge', '4-lane', 'East India'],
    },
    {
      id: 'mumbai-ring-road',
      title: 'Mumbai Peripheral Ring Road',
      lanes: 8,
      location: 'Mumbai, Maharashtra, India',
      lengthKm: 110.0,
      client: 'MSRDC',
      contractor: 'Opas Infra Projects',
      status: 'Planning',
      description:
        '8-lane ring road to decongest city traffic with grade-separated interchanges, toll plazas, and ITS-based incident management.',
      images: ['/assets/projects/complete/pro_4.avif'],
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=72.75%2C18.85%2C73.15%2C19.30&layer=mapnik&marker=19.12%2C72.90',
      tags: ['Ring Road', '8-lane', 'West India'],
    },
  ]);

  // UI state
  selectedIndex = signal<number>(0);
  currentImageIndex = signal<number>(0);
  autoplay = signal<boolean>(true);

  // Derived data
  selectedProject = computed(() => this.projects()[this.selectedIndex()]);
  otherProjects = computed(() => this.projects().filter((_, i) => i !== this.selectedIndex()));

  private intervalId: any = null;

  ngOnInit(): void {
    // SEO
    this.title.setTitle('Road & Highway Projects | Opasbizz Infratech Pvt. Ltd.');
    this.meta.updateTag({ name: 'description', content: 'Explore Opas Infra road projects: 4-lane, 6-lane, and 8-lane highways with galleries, specs, and maps.' });
    this.meta.updateTag({ name: 'robots', content: 'index,follow' });

    // Lightweight auto-rotate gallery
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  // selectedProject() should already exist; we convert its map URL to a SafeResourceUrl
safeMapUrl = computed<SafeResourceUrl>(() =>
  this.sanitizer.bypassSecurityTrustResourceUrl(this.selectedProject().mapEmbedUrl)
);

  // Gallery controls
  prevImage() {
    const total = this.selectedProject().images.length;
    this.currentImageIndex.update(i => (i - 1 + total) % total);
  }
  nextImage() {
    const total = this.selectedProject().images.length;
    this.currentImageIndex.update(i => (i + 1) % total);
  }
  goToImage(i: number) {
    this.currentImageIndex.set(i);
  }

  // Project switching
  selectProject(index: number) {
    if (index === this.selectedIndex()) return;
    this.selectedIndex.set(index);
    this.currentImageIndex.set(0);
    // keep autoplay consistent
    if (this.autoplay()) {
      this.stopAutoPlay();
      this.startAutoPlay();
    }
  }

  /** Helpers for ngFor trackBy to minimize DOM churn (Lighthouse) */
  trackByIndex = (_: number, __: unknown) => _;
  trackById = (_: number, p: RoadProject) => p.id;

  private startAutoPlay() {
    this.intervalId = setInterval(() => this.nextImage(), 5000);
  }
  private stopAutoPlay() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = null;
  }
}
