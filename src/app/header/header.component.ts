import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, HostListener, Inject, OnInit, PLATFORM_ID, Renderer2 } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  toggleMenu = false;

  // keep a flag present (even if not used) to avoid template errors in older layouts
  hideTopBar = false;
  private lastScrollTop = 0;

  constructor(
    private renderer: Renderer2,
    @Inject(DOCUMENT) private doc: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    // Inject Organization JSON-LD (SEO rich result) once
    if (!this.doc.getElementById('org-jsonld')) {
      const script = this.renderer.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'org-jsonld';
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': 'Opas Bizz Pvt. Ltd.',
        'url': 'https://opasbizz.com',
        'logo': 'https://opasbizz.com/assets/company_logo/opasbizz_logo.svg',
        'contactPoint': [{
          '@type': 'ContactPoint',
          'telephone': '+9101204512832',
          'contactType': 'customer service',
          'areaServed': 'IN',
          'availableLanguage': ['en', 'hi']
        }]
      });
      this.renderer.appendChild(this.doc.head, script);
    }
  }

  // Disable hide-on-scroll fully (design unchanged)
  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Neutralize any prior logic
    this.hideTopBar = false;
    this.lastScrollTop = Math.max(
      0,
      (typeof window !== 'undefined'
        ? window.pageYOffset || document.documentElement.scrollTop || 0
        : 0)
    );
    return;
  }

  @HostListener('window:resize', [])
  onResize() {
    if (typeof window !== 'undefined' && window.innerWidth >= 993 && this.toggleMenu) {
      this.toggleMenu = false;
    }
  }

  closeMenu() {
    if (typeof window !== 'undefined' && window.innerWidth < 993) {
      this.toggleMenu = false;
    }
  }
}
