import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

type NavLink = { label: string; path: string; external?: boolean; rel?: string; };

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  // ⚡ Perf: Footer mostly static → skip hydration + OnPush (cuts JS work/TBT)
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'contentinfo',
    'aria-label': 'Website footer',
    // Angular 17+ island: prevent client hydration of this static island
    ngSkipHydration: 'true'
  }
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly company = 'Opasbizz Infratech Pvt. Ltd.';
  readonly address = 'F09 Anjuman House Block C-23, Sector 63, Noida, Uttar Pradesh 201301';
  readonly phone = '+0120-4765578';
  readonly email = 'info@opasinfra.com';

  // Internal nav for sitelinks (use *ngFor in HTML with routerLink)
  readonly siteLinks: NavLink[] = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Projects — Ongoing', path: '/projects/ongoing' },
    { label: 'Projects — Completed', path: '/projects/completed' },
    { label: 'Contact Us', path: '/contact' }
  ];

  // External links (render with rel + target for SEO/CLS safety)
  readonly social: NavLink[] = [
    { label: 'LinkedIn', path: 'https://www.linkedin.com/company/REPLACE_LINKEDIN', external: true, rel: 'noopener nofollow' },
    { label: 'Instagram', path: 'https://www.instagram.com/REPLACE_INSTAGRAM', external: true, rel: 'noopener nofollow' },
    { label: 'YouTube', path: 'https://www.youtube.com/@REPLACE_YOUTUBE', external: true, rel: 'noopener nofollow' },
    { label: 'X (Twitter)', path: 'https://x.com/REPLACE_TWITTER', external: true, rel: 'noopener nofollow' }
  ];
}
