import { Injectable, Inject, Renderer2, RendererFactory2 } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private r: Renderer2;

  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
    rf: RendererFactory2
  ) {
    this.r = rf.createRenderer(null, null);
  }

  setTags(opts: {
    title?: string;
    description?: string;
    canonicalUrl?: string;
    image?: string;
    robots?: string;
    url?: string;
  }) {
    if (opts.title) this.title.setTitle(opts.title);
    if (opts.description) this.meta.updateTag({ name: 'description', content: opts.description });

    const url = opts.url || this.getUrl();
    const image = opts.image || `${this.origin()}/assets/og/cover.jpg`;
    const robots = opts.robots || 'index,follow';

    // Open Graph
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'Opasbizz Infratech Pvt Ltd' });
    if (opts.title) this.meta.updateTag({ property: 'og:title', content: opts.title });
    if (opts.description) this.meta.updateTag({ property: 'og:description', content: opts.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });

    // Twitter
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    if (opts.title) this.meta.updateTag({ name: 'twitter:title', content: opts.title });
    if (opts.description) this.meta.updateTag({ name: 'twitter:description', content: opts.description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    // Robots
    this.meta.updateTag({ name: 'robots', content: robots });

    // Canonical
    if (opts.canonicalUrl) this.setCanonical(opts.canonicalUrl);
  }

  setCanonical(url: string) {
    let link: HTMLLinkElement | null = this.doc.querySelector("link[rel='canonical']");
    if (!link) {
      link = this.r.createElement('link');
      this.r.setAttribute(link, 'rel', 'canonical');
      this.r.appendChild(this.doc.head, link);
    }
    this.r.setAttribute(link, 'href', url);
  }

  setJsonLd(id: string, data: any) {
    let script = this.doc.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.r.createElement('script');
      this.r.setAttribute(script, 'type', 'application/ld+json');
      this.r.setAttribute(script, 'id', id);
      this.r.appendChild(this.doc.head, script);
    }
    if (script) {
      script.text = JSON.stringify(data);
    }
  }

  origin(): string {
    try {
      const { protocol, host } = this.doc.location;
      return `${protocol}//${host}`;
    } catch {
      return '';
    }
  }

  private getUrl(): string {
    try {
      return this.doc.location?.href || '';
    } catch {
      return '';
    }
  }
}
