import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-news-media',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-media.component.html',
  styleUrls: ['./news-media.component.scss']
})
export class NewsMediaComponent {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('News & Media - Opas Bizz Pvt. Ltd.');
    this.meta.addTags([
      { name: 'description', content: 'Read the latest news, media coverage, and press releases of Opas Bizz Pvt. Ltd. across the world.' },
      { name: 'keywords', content: 'Opas Bizz news, press release, media, infrastructure news, fintech media' },
      { name: 'robots', content: 'index, follow' }
    ]);
  }

  newsList = [
    {
      title: 'Featured in The Economic Times',
      summary: 'Opasbizz Infratech Pvt. Ltd. is recognized as one of the fastest-growing infrastructure enablers in South Asia. The company is dedicated to transforming urban landscapes through innovation, quality construction, and sustainable development. With a focus on excellence and growth, Opasbizz continues to build modern, reliable, and future-ready infrastructure solutions.',
      image: 'assets/news-media/news1.avif',
      date: 'June 2025',
   
    },
    {
      title: 'Opasbizz Infratech Pvt. Ltd. – Building the Future Skyline',
      summary: 'Modern high-rise buildings under construction, symbolizing rapid growth, innovation, and excellence in urban infrastructure development. It reflects a vision of progress, architectural advancement, and commitment to creating sustainable, future-ready cities. The ongoing construction highlights continuous efforts toward transforming skylines and enhancing the quality of urban living.',
      image: '/assets/news-media/news7.avif',
      date: 'June 2025',
  
    },
    {
      title: 'Urban Transit Innovation',
      summary: 'Urban Transit Innovation by OPASBIZZ Infratech Pvt. Ltd. highlights the company’s commitment to building advanced metro and transport infrastructure across India. Through cutting-edge engineering, sustainability, and smart city integration, OPASBIZZ is transforming urban mobility — making daily travel faster, safer, and more efficient for millions while driving India’s infrastructure revolution.',
      image: '/assets/news-media/news3.avif',
      date: 'July 2025',
      
    },
    {
      title: 'Recognized for Excellence in Infrastructure',
      summary: '"OPASBIZZ Infratech Pvt. Ltd. has been recognized for its outstanding contribution to airport infrastructure development, showcasing excellence in engineering, innovation, and reliability. With a strong commitment to quality and sustainable growth, the company continues to empower India’s progress by building world-class aviation facilities that enhance connectivity, safety, and economic development.',

      image: '/assets/news-media/news4.avif',
      date: 'July 2025',
   
    },
    {
      title: 'Shaping the Future of Infrastructure',
      summary: 'Opasbizz Infratech Pvt. Ltd. is redefining modern construction through unmatched precision, innovation, and a strong commitment to quality. By integrating advanced technologies, sustainable methods, and expert craftsmanship, the company continues to deliver world-class infrastructure projects that shape India’s future skyline with trust, excellence, and visionary engineering.',
      image: '/assets/news-media/news5.avif',
      date: 'May 2025',
 
    },
    {
      title: 'Highway Infrastructure Excellence by Opasbizz Infratech Pvt. Ltd.',
      summary: 'Opasbizz Infratech Pvt. Ltd. is redefining modern construction with precision, innovation, and a focus on excellence in highway infrastructure. Through advanced engineering, sustainable design, and cutting-edge technology, the company is building safer, smarter, and more durable roads that connect communities, boost trade, and drive India’s growth toward a stronger, modern future.',

      image: '/assets/news-media/news8.avif',
      date: 'May 2025',
 
    }
  ];
  ngOnInit() {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "NewsMediaOrganization",
      "name": "Opasbizz Infratech Pvt. Ltd.",
      "url": "https://www.opasinfra.com/news-media",
      "logo": "https://www.opasinfra.com/assets/new_logo.webp"
    });
    document.head.appendChild(script);
  }

}
