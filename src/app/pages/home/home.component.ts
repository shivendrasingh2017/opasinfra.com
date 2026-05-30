import { Component } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common'; // ✅ Required for ngStyle
import {  OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../app/core/seo.service';


interface ProjectImage {
  src: string;
  category: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, NgFor, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
   categories: string[] = [
    'All', 'Commercial', 'Education', 'Industrial', 'Residential', 'Office', 'Reconstruction'
  ];

  projectImages: ProjectImage[] = [
    
    { src: 'assets/home_image/project_image/bridge_under_constr.jpg', category: 'Reconstruction' },
    { src: 'assets/home_image/project_image/bridge_under_construction.jpg', category: 'Residential' },
    { src: 'assets/home_image/project_image/ganga_bridge_construction.jpg', category: 'Office' },
    { src: 'assets/home_image/project_image/ongoing_expressway.jpg', category: 'Reconstruction' },
    { src: 'assets/home_image/project_image/bridge_under_constr.jpg', category: 'Commercial' },
    { src: 'assets/banner1.avif', category: 'Education' },
    { src: 'assets/projects/ongoing/Industrious.jpg', category: 'Industrial' },
    { src: 'assets/ai_images/image1.avif', category: 'Education' },
    { src: 'assets/banner1.avif', category: 'Commercial' },
  ];

  selectedCategory: string = 'All';
  slideImages = [
    'media_news.avif',
    'opas_banner.avif',
    'city_banner.avif',
    'highway_construction.avif',
    'bridge_banner.avif',
    'airport_construction.avif',
    'train_con.avif'
  ];

  slideTitles = ['',
    'Smart City Development',
    'Highway Construction Excellence',
    'Bridging Progress',
    'Airport Infrastructure',
    'Railway Terminal Projects'
  ];

  // slideBreadcrumbs = ['',
  //   'City Infra',
  //   'Highways',
  //   'Bridges',
  //   'Airports',
  //   'Urban Projects'
  // ];

  currentSlideIndex = 0;
  stats = [
    { label: 'Active Experts', count: 0, target: 25 },
    { label: 'Satisfied Clients', count: 0, target: 50 },
    { label: 'Project Complete', count: 0, target: 100 }
  ];

  skills = [
    { name: 'Architecher', percent: 85 },
    { name: 'Construction', percent: 78 },
    { name: 'Building', percent: 65 },
    { name: 'Interior', percent: 40 },
    { name: 'Commercial', percent: 55 }
  ];
  //  slides = [
  //   {
  //     image: 'assets/home_image/bridge_banner.avif',
  //     title: 'HELPING YOU AND YOUR HOUSE BECOME BETTER ACQUAINTED.',
  //     breadcrumb: 'Project Detail'
  //   },
  //   {
  //     image: 'assets/home_image/Airport Construction.avif',
  //     title: 'CREATING QUALITY URBAN LIFESTYLES, BUILDING STRONGER COMMUNITIES.',
  //     breadcrumb: 'About Us'
  //   },
  //   {
  //     image: 'assets/home_image/Urban Flyover Construction.avif',
  //     title: 'BUILDING A SMARTER TOMORROW WITH STRONGER FOUNDATIONS.',
  //     breadcrumb: 'Our Vision'
  //   },
  //   {
  //     image: 'assets/home_image/highway_construction.avif',
  //     title: 'BUILDING A SMARTER TOMORROW WITH STRONGER FOUNDATIONS.',
  //     breadcrumb: 'Our Vision'
  //   },
  //   {
  //     image: 'assets/home_image/city_banner.avif',
  //     title: 'BUILDING A SMARTER TOMORROW WITH STRONGER FOUNDATIONS.',
  //     breadcrumb: 'Our Vision'
  //   },
  //    {
  //     image: 'assets/home_image/Water Treatment Construction.avif',
  //     title: 'BUILDING A SMARTER TOMORROW WITH STRONGER FOUNDATIONS.',
  //     breadcrumb: 'Our Vision'
  //   }
  // ];

  // project start/////
opasProjects = [
  {
    image: 'assets/home_image/project_image/project001.jpg',
    title: 'Worker Zone',
    subtitle: 'On-site Execution'
  },
  {
    image: 'assets/home_image/project_image/project002.jpg',
    title: 'Industrial Work',
    subtitle: 'Safety & Precision'
  },
  {
    image: 'assets/home_image/project_image/project003.jpg',
    title: 'Renovation',
    subtitle: 'Dazzling Design'
  }
];

  // ////project end /////

  // projectImages: string[] = [

  //   'assets/projects/ongoing/Industrious.jpg',
  //   'assets/ai_images/image1.avif',
  //   'assets/banner1.avif',
  //   'assets/ai_images/image1.avif',
  //   'assets/projects/ongoing/Industrious.jpg',
  //   'assets/banner1.avif',
  //   'assets/ai_images/image1.avif',
  //   'assets/projects/ongoing/Industrious.jpg',
  //   'assets/banner1.avif',
  //   'assets/ai_images/image1.avif',
  //  'assets/projects/ongoing/Industrious.jpg',
  // ];
 

 
imageList: string[] = [
    'assets/banner1.avif',
    'assets/banner1.avif',
    'assets/banner1.avif'
  ];

  currentImage: string = this.imageList[0];
  // private imageIndex = 0;

  slidess = [
    {
      image: 'assets/ai_images/image1.avif',
      alt: 'Construction worker holding support',
      highlight: 'Contrary to popular belief, lorem Ipsum is not simply text. It has roots in a piece of classical Latin literature from 45 BC.',
      description: 'There are many variations of passages available, but the majority have suffered alteration in some form.',
      link: '/about'
    },
    {
      image: 'assets/ai_images/image2.avif',
      alt: 'Engineer inspecting site',
      highlight: 'We deliver top-quality builds on time and budget.',
      description: 'Every project is handled with professionalism and precision for lasting value.',
      link: '/services'
    },
    {
      image: 'assets/ai_images/image3.avif',
      alt: 'Safety inspection in process',
      highlight: 'Certified processes and skilled professionals.',
      description: 'You can rely on us to build with integrity and pride.',
      link: '/projects'
    },
    {
      image: 'assets/ai_images/imag4.avif',
      alt: 'Safety inspection in process',
      highlight: 'Certified processes and skilled professionals.',
      description: 'You can rely on us to build with integrity and pride.',
      link: '/projects'
    }
  ];

 currentIndex = 0;
intervalId: any;
  
 
 constructor(
    private route: ActivatedRoute,
    private seo: SeoService
  ) {}


  

  ngOnInit(): void {

const data = this.route.snapshot.data || {};
    this.seo.setTags({
      title: 'Opasbizz Infratech Pvt. Ltd. | Infrastructure & Construction Company India',
      description: data['description'] || 'Official website of Opasbizz Infratech Pvt. Ltd., a leading infrastructure company in Noida, Uttar Pradesh. Specializing in EPC, roads, bridges, and industrial projects across India.',
      canonicalUrl: data['canonical'] || 'https://opasinfra.com/',
      url: typeof window !== 'undefined' ? window.location.href : 'https://opasinfra.com/'
    });

    // JSON-LD: Organization (helps for brand queries)
    this.seo.setJsonLd('org-jsonld', {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Opasbizz Infratech Pvt Ltd",
      "alternateName": ["Opasbizz","opasbizz infratech", "opasbizz infratech pvt. ltd.", "Opasbizz Infratech"],
      "url": "https://opasinfra.com/",
      "logo": "https://opasinfra.com/assets/company_logo/opasbizz_logo.svg",
      "telephone": ["+0120-4765578", "+91-9111001049"],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "F09 Anjuman House Block C-23, Sector 63",
        "addressLocality": "Noida",
        "addressRegion": "UP",
        "postalCode": "201301",
        "addressCountry": "IN"
      }
    });

    // JSON-LD: WebSite + SearchAction (optional)
    this.seo.setJsonLd('website-jsonld', {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Opasbizz Infratech Pvt Ltd",
      "url": "https://opasinfra.com/",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://opasinfra.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    });

    this.animateCounters();
     setInterval(() => {
      this.currentSlideIndex = (this.currentSlideIndex + 1) % this.slideImages.length;
    }, 5000);
    
    
     this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.slidess.length;
    }, 5000); // Auto slide every 5 seconds
  }


   ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

goToSlide(index: number): void {
    this.currentIndex = index;
  }
 


  get filteredImages(): ProjectImage[] {
    if (this.selectedCategory === 'All') {
      return this.projectImages;
    }
    return this.projectImages.filter(img => img.category === this.selectedCategory);
  }

  setCategory(category: string) {
    this.selectedCategory = category;
  }


   animateCounters() {
    this.stats.forEach((stat, index) => {
      let current = 0;
      const step = Math.ceil(stat.target / 40); // Adjust for speed
      const interval = setInterval(() => {
        current += step;
        if (current >= stat.target) {
          current = stat.target;
          clearInterval(interval);
        }
        this.stats[index].count = current;
      }, 50);
    });
  }
}
