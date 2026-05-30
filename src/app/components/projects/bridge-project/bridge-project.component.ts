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

interface BridgeProject {
  id: string;
  title: string;
  type: 'Cable-Stayed' | 'Suspension' | 'Arch' | 'Box Girder' | 'Truss';
  river: string;
  location: string;
  lanes: number;
  totalLengthM: number;
  mainSpanM: number;
  client: string;
  contractor: string;
  status: 'Planning' | 'Under Construction' | 'Completed';
  started: string;     // YYYY-MM
  completion: string;  // YYYY-MM | 'TBD'
  description: string;
  highlights: string[];
  images: string[];
  mapEmbedUrl: string; // sanitized below
  tags: string[];
}

@Component({
  selector: 'app-bridge-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bridge-project.component.html',
  styleUrl: './bridge-project.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BridgeProjectComponent implements OnInit, OnDestroy {
  private title = inject(Title);
  private meta = inject(Meta);
  private sanitizer = inject(DomSanitizer);

  /** Requested image path */
  private heroImg = 'assets/home_image/bridge_banner.avif';
  private heroImg1 = '/assets/projects/complete/pro_2.avif';
  private heroImg2 = '/assets/projects/complete/pro_3.avif';

  project = signal<BridgeProject>({
    id: 'ganga-river-bridge-01',
    title: 'Ganga River Cable-Stayed Bridge',
    type: 'Cable-Stayed',
    river: 'Ganga',
    location: 'Patna, Bihar, India',
    lanes: 6,
    totalLengthM: 4500,
    mainSpanM: 350,
    client: 'NHAI',
    contractor: 'Opas Infra EPC',
    status: 'Under Construction',
    started: '2024-10',
    completion: '2027-06',
    description:
      'A landmark cable-stayed crossing designed for durability and capacity. The project includes seismic-resilient pylons, orthotropic steel deck, smart health monitoring, and robust river training works.',
    highlights: [
      'Orthotropic steel deck with anti-corrosion system',
      'Seismic-compliant pylons & bearings',
      'Integrated SHM (fiber optic sensors)',
      'High-capacity drainage & dehumidification',
      'Wind tunnel validated aerodynamics'
    ],
    images: [ this.heroImg1, this.heroImg2, this.heroImg, this.heroImg],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=85.00%2C25.50%2C85.25%2C25.70&layer=mapnik&marker=25.62%2C85.12',
    tags: ['Bridge', 'Cable-Stayed', '6-lane', 'River Training']
  });

  /** Gallery state */
  currentImageIndex = signal<number>(0);
  private intervalId: any = null;

  /** Sanitized map URL (prevents NG0904) */
  safeMapUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.project().mapEmbedUrl)
  );

  /** Number formatting */
  totalLength = computed(() =>
    new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(this.project().totalLengthM)
  );
  mainSpan = computed(() =>
    new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(this.project().mainSpanM)
  );

  ngOnInit(): void {
    // SEO
    this.title.setTitle(`${this.project().title} | Bridge Projects | Opasbizz Infratech Pvt. Ltd.`);
    this.meta.updateTag({
      name: 'description',
      content: `${this.project().title} over ${this.project().river} in ${this.project().location} — ${this.project().lanes} lanes, total length ${this.totalLength()} m, main span ${this.mainSpan()} m.`
    });
    this.meta.updateTag({ name: 'robots', content: 'index,follow' });

    // lightweight auto-rotate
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
