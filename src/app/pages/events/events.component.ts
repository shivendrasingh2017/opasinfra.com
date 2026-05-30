import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { Title, Meta, DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

type EventCategory = 'Conference' | 'Expo' | 'Webinar' | 'Workshop' | 'Summit';

interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  start: string;   // ISO date: '2025-09-12'
  end: string;     // ISO date
  city: string;
  country: string;
  venue: string;
  description: string;
  image: string;
  mapEmbedUrl: string;  // sanitized before binding
  tags: string[];
  registerUrl?: string;
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventsComponent implements OnInit, OnDestroy {
  private title = inject(Title);
  private meta = inject(Meta);
  private sanitizer = inject(DomSanitizer);
  private doc = inject(DOCUMENT);

  /** Using your provided image for demo */
  private img = 'assets/contact_image/road_matro.avif';

  /** All events (replace/extend with real data) */
  events = signal<EventItem[]>([
    {
      id: 'infra-summit-2025',
      title: 'Opasbizz Infratech Pvt. Ltd. Infrastructure Summit 2025',
      category: 'Summit',
      start: '2025-09-18',
      end: '2025-09-20',
      city: 'New Delhi',
      country: 'India',
      venue: 'Pragati Maidan',
      description:
        'A three-day leadership forum on highways, bridges, and metro—spotlighting green materials, digital delivery, and resilient design.',
      image: "assets/events/eventE.avif",
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=77.22%2C28.60%2C77.25%2C28.63&layer=mapnik&marker=28.615%2C77.235',
      tags: ['Highways', 'Sustainability', 'Digital Twin'],
      registerUrl: 'https://example.com/register/infra-summit-2025'
    },
    {
      id: 'smart-highways-expo-2026',
      title: 'Smart Highways Expo',
      category: 'Expo',
      start: '2026-09-10',
      end: '2026-09-12',
      city: 'Bengaluru',
      country: 'India',
      venue: 'BIEC Exhibition Centre',
      description:
        'Exhibition showcasing smart highway technologies including IoT-based traffic monitoring, solar roads, EV charging corridors, and AI-driven maintenance.',
      image: 'assets/events/eventD.avif',
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=77.48%2C13.00%2C77.60%2C13.05&layer=mapnik&marker=13.02%2C77.54',
      tags: ['IoT', 'EV Corridors', 'Smart Roads']
    },
    {
      id: 'green-building-summit-2026',
      title: 'Green Building Summit',
      category: 'Conference',
      start: '2026-04-18',
      end: '2026-04-20',
      city: 'New Delhi',
      country: 'India',
      venue: 'Pragati Maidan Convention Centre',
      description:
        'A summit focusing on sustainable building design, energy-efficient materials, and net-zero carbon construction.',
      image: 'assets/events/eventL.avif',
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=77.21%2C28.60%2C77.25%2C28.64&layer=mapnik&marker=28.62%2C77.23',
      tags: ['Sustainability', 'Net-Zero', 'Energy Efficiency']
    },
    {
      id: 'airport-modernization-expo-2026',
      title: 'Airport Modernization Expo',
      category: 'Expo',
      start: '2026-06-20',
      end: '2026-06-22',
      city: 'Mumbai',
      country: 'India',
      venue: 'Chhatrapati Shivaji Maharaj International Airport Expo Center',
      description:
        'Expo showcasing smart airport technologies including AI-driven baggage handling, self-check-in kiosks, and EV ground fleets.',
      image: 'assets/events/eventA.avif',
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=72.84%2C19.08%2C72.89%2C19.12&layer=mapnik&marker=19.10%2C72.86',
      tags: ['Smart Airport', 'Automation', 'EV Ground Fleet']
    },
    {
      id: 'metro-expo-2025',
      title: 'Metro & Urban Transit Expo',
      category: 'Expo',
      start: '2025-11-07',
      end: '2025-11-09',
      city: 'Mumbai',
      country: 'India',
      venue: 'BKC Exhibition Center',
      description:
        'Showcase of metro lines, viaducts, TBM tunnelling, and station architecture with safety and accessibility at the core.',
      image: "assets/events/eventM.avif",
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=72.84%2C19.05%2C72.87%2C19.08&layer=mapnik&marker=19.065%2C72.855',
      tags: ['Metro', 'Tunnelling', 'Stations']
    },
    {
      id: 'bridge-conference-2026',
      title: 'International Bridge Conference',
      category: 'Conference',
      start: '2026-02-12',
      end: '2026-02-14',
      city: 'Kolkata',
      country: 'India',
      venue: 'Science City Convention Centre',
      description:
        'Technical sessions on cable-stayed/suspension bridges, SHM systems, fatigue, and wind-resistant deck aerodynamics.',
      image: "assets/events/eventI.avif",
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=88.39%2C22.53%2C88.41%2C22.54&layer=mapnik&marker=22.535%2C88.400',
      tags: ['Cable-stayed', 'Monitoring', 'Aerodynamics']
    },
    {
      id: 'qa-webinar-pavements',
      title: 'QA for Long-Life Concrete Pavements',
      category: 'Webinar',
      start: '2025-10-05',
      end: '2025-10-05',
      city: 'Online',
      country: 'India',
      venue: 'Virtual',
      description:
        'A focused webinar on mix design, joints, and lifecycle QA/QC for expressway pavements with real-world case studies.',
      image: "assets/events/eventJ.avif",
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=77.20%2C28.60%2C77.22%2C28.62&layer=mapnik&marker=28.61%2C77.21',
      tags: ['Pavements', 'QA/QC', 'Concrete']
    },
    {
      id: 'smart-ports-expo-2026',
      title: 'Smart Ports & Logistics Expo',
      category: 'Expo',
      start: '2026-10-05',
      end: '2026-10-07',
      city: 'Kochi',
      country: 'India',
      venue: 'Cochin Port Exhibition Centre',
      description:
        'Expo on smart port management systems, automated container handling, and integrated logistics corridors.',
      image: 'assets/events/eventG.avif',
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=76.24%2C9.94%2C76.28%2C9.98&layer=mapnik&marker=9.96%2C76.26',
      tags: ['Smart Ports', 'Logistics', 'Automation']
    }
  ]);

  /** UI state */
  selectedIndex = signal<number>(0);
  query = signal<string>('');
  category = signal<'All' | EventCategory>('All');
  year = signal<'All' | number>('All');

  /** Derived */
  years = computed(() => {
    const ys = new Set(this.events().map(e => new Date(e.start).getFullYear()));
    return ['All', ...Array.from(ys).sort((a: any, b: any) => a - b)] as Array<'All' | number>;
  });

  filteredEvents = computed(() => {
    const q = this.query().trim().toLowerCase();
    const cat = this.category();
    const yr = this.year();

    return this.events().filter(e => {
      const inCat = cat === 'All' ? true : e.category === cat;
      const inYear = yr === 'All' ? true : new Date(e.start).getFullYear() === yr;
      const inQuery = !q
        || e.title.toLowerCase().includes(q)
        || e.city.toLowerCase().includes(q)
        || e.description.toLowerCase().includes(q)
        || e.tags.some(t => t.toLowerCase().includes(q));
      return inCat && inYear && inQuery;
    });
  });

  selectedEvent = computed(() => {
    const list = this.filteredEvents();
    // keep selection valid under filtering
    const idx = Math.min(this.selectedIndex(), Math.max(0, list.length - 1));
    return list[idx] ?? this.events()[0];
  });

  /** Sanitize map URL to avoid NG0904 */
  safeMapUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.selectedEvent().mapEmbedUrl)
  );

  /** Helpers */
  trackById = (_: number, e: EventItem) => e.id;

  formatRange = (s: string, e: string) => {
    const fmt = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    const a = fmt.format(new Date(s));
    const b = fmt.format(new Date(e));
    return a === b ? a : `${a} – ${b}`;
  };

  private ldScriptEl?: HTMLScriptElement;

  ngOnInit(): void {
    // SEO
    this.title.setTitle('Events & Exhibitions | Opasbizz Infratech Pvt. Ltd.');
    this.meta.updateTag({
      name: 'description',
      content: 'Explore upcoming infrastructure events, expos, and conferences from Opas Infra—highways, bridges, metro and more.'
    });
    this.meta.updateTag({ name: 'robots', content: 'index,follow' });

    // JSON-LD (ItemList of events)
    const itemList = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: this.events().map((e, i) => ({
        '@type': 'Event',
        position: i + 1,
        name: e.title,
        startDate: e.start,
        endDate: e.end,
        eventAttendanceMode: e.venue === 'Virtual'
          ? 'https://schema.org/OnlineEventAttendanceMode'
          : 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'Place',
          name: e.venue,
          address: {
            '@type': 'PostalAddress',
            addressLocality: e.city,
            addressCountry: e.country
          }
        },
        image: [e.image],
        url: e.registerUrl ?? this.doc.URL
      }))
    };

    this.ldScriptEl = this.doc.createElement('script');
    this.ldScriptEl.type = 'application/ld+json';
    this.ldScriptEl.text = JSON.stringify(itemList);
    this.doc.head.appendChild(this.ldScriptEl);
  }

  ngOnDestroy(): void {
    if (this.ldScriptEl) this.doc.head.removeChild(this.ldScriptEl);
  }

  /** UI interactions */
  onSearch(value: string) { this.query.set(value); this.selectedIndex.set(0); }
  onCategory(value: string) { this.category.set(value as any); this.selectedIndex.set(0); }
  onYear(value: string) {
    this.year.set(value === 'All' ? 'All' : Number(value));
    this.selectedIndex.set(0);
  }
  selectCard(idx: number) { this.selectedIndex.set(idx);
    // 👇 yeh line add karo
  window.scrollTo({ top: 0, behavior: 'smooth' });
   }
}
