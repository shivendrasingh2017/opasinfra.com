import { Component, Inject, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { NgOptimizedImage } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage,RouterLink],
  templateUrl: './certificates.component.html',
  styleUrls: ['./certificates.component.scss'],
})
export class CertificatesComponent implements OnInit, AfterViewInit {
  certificates = [
    {
      title: 'GST Registration Certificate',
      issuer: 'Government of India',
      issueDate: '2023-04-01',
      src: 'assets/banner1.avif',
      width: 900,
      height: 1200,
      alt: 'GST Registration Certificate of Opasbizz Infratech Pvt. Ltd.'
    },
    {
      title: 'MSME/Udyam Registration',
      issuer: 'Ministry of MSME',
      issueDate: '2023-05-15',
      src: 'assets/banner1.avif',
      width: 900,
      height: 1200,
      alt: 'MSME Registration Certificate of Opasbizz Infratech Pvt. Ltd.'
    },
    {
      title: 'ISO Compliance (Placeholder)',
      issuer: 'International Standardization',
      issueDate: '2024-08-01',
      src: 'assets/banner1.avif',
      width: 900,
      height: 1200,
      alt: 'ISO Compliance Certificate of Opasbizz Infratech Pvt. Ltd.'
    },
    {
      title: 'Trade License',
      issuer: 'Municipal Authority',
      issueDate: '2024-10-10',
      src: 'assets/banner1.avif',
      width: 900,
      height: 1200,
      alt: 'Trade License Certificate of Opasbizz Infratech Pvt. Ltd.'
    }
  ];

  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    this.title.setTitle('Certificates | Opasbizz Infratech Pvt. Ltd.');
    this.meta.updateTag({
      name: 'description',
      content:
        'Official certificates of Opasbizz Infratech Pvt. Ltd. including GST, MSME, ISO, and Trade License.'
    });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: 'Certificates | Opasbizz Infratech Pvt. Ltd.' });
    this.meta.updateTag({
      property: 'og:description',
      content: 'Browse the official certificates of Opasbizz Infratech Pvt. Ltd.'
    });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }

  ngAfterViewInit(): void {
    const origin = this.document.location?.origin || '';
    const ld: any = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'Opasbizz Infratech Pvt. Ltd.',
      'url': origin || 'https://www.example.com',
      'logo': origin + '/assets/company_logo/opasbizz_logo.svg',
      'hasCredential': this.certificates.map(c => ({
        '@type': 'EducationalOccupationalCredential',
        'name': c.title,
        'issuer': { '@type': 'Organization', 'name': c.issuer },
        'dateIssued': c.issueDate,
        'credentialCategory': 'ComplianceCertificate',
        'url': origin + c.src
      }))
    };
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(ld);
    this.document.head.appendChild(script);
  }
}
