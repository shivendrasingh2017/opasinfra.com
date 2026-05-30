import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';


interface WorldRecord {
  id: number;
  title: string;
  description: string;
  location: string;
  year: number;
  company: string;
  image: string; // thumbnail
  images: string[]; // gallery
  date: string;
  awardedBy: string;
}

@Component({
  selector: 'app-world-record',
  imports: [CommonModule],
  templateUrl: './world-record.component.html',
  styleUrl: './world-record.component.scss'
})
export class WorldRecordComponent {
   constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('World Records - Opasbizz Infratech  Pvt. Ltd.');
    this.meta.addTags([
      { name: 'description', content: 'Discover our incredible world records and achievements across industries at Opasbizz Infratech Pvt. Ltd.' },
      { name: 'keywords', content: 'world records, achievements, Opas Bizz, milestones, infrastructure' },
      { name: 'robots', content: 'index, follow' },
    ]);
  }
 bannerImage = 'assets/world_record/artboard.avif';

  records: WorldRecord[] = [
  {
    id: 1,
    title: 'Fastest Highway Construction',
    description: 'Opas Bizz Pvt Ltd set a world record by completing the expressway in record time.',
    location: 'Lucknow, India',
    year: 2024,
    company: 'Opasbizz Infratech Pvt. Ltd.',
    image: 'assets/world_record/highway_big.jpg',
    images: [
      'assets/world_record/popup_images/14.avif',
      'assets/world_record/popup_images/11.avif'
    ],
    date: '2024-01-20',
    awardedBy: 'World Records India'
  },
  {
    id: 2,
    title: 'Largest Bridge Built',
    description: 'Completion of the largest river bridge under challenging conditions.',
    location: 'Varanasi, India',
    year: 2023,
    company: 'Opasbizz Infratech Pvt. Ltd.',
    image: 'assets/world_record/popup_images/5.avif',
    images: ['assets/world_record/popup_images/2.avif',
      // 'assets/world_record/construction_hat.jpg',
      'assets/world_record/rezwan.jpg'
    ],
    date: '2023-08-14',
    awardedBy: 'Asia Book of Records'
  },
  {
    id: 3,
    title: 'Longest Continuous Concrete Pour',
    description: 'Achieved a record-breaking continuous concrete pour for a metro tunnel section.',
    location: 'Delhi, India',
    year: 2022,
    company: 'Opasbizz Infratech Pvt. Ltd.',
    image: 'assets/world_record/eventK.avif',
    images: ['assets/world_record/popup_images/16.avif',
      'assets/world_record/popup_images/6.avif'
     
    ],
    date: '2022-05-11',
    awardedBy: 'Limca Book of Records'
  },
  {
    id: 4,
    title: 'Tallest Metro Pier Constructed',
    description: 'Engineered and built the tallest metro pier in the country with precision.',
    location: 'Hyderabad, India',
    year: 2021,
    company: 'Opasbizz Infratech Pvt. Ltd.',
    image: 'assets/world_record/eventB.avif',
    images: ['assets/world_record/popup_images/1.avif',
      'assets/world_record/popup_images/3.avif',
      
    ],
    date: '2021-09-25',
    awardedBy: 'India Book of Records'
  },
  {
    id: 5,
    title: 'Fastest Airport Runway Construction',
    description: 'Completed a modern airport runway with advanced lighting systems in record time.',
    location: 'Ahmedabad, India',
    year: 2020,
    company: 'Opasbizz Infratech Pvt. Ltd.',
    image: 'assets/world_record/popup_images/15.avif',
    images: ['assets/world_record/popup_images/7.avif',
      'assets/world_record/eventC.avif',
     
    ],
    date: '2020-12-18',
    awardedBy: 'World Records Academy'
  },
  {
    id: 6,
    title: 'Longest Elevated Expressway',
    description: 'Constructed the longest elevated expressway with minimal disruption to city traffic.',
    location: 'Kanpur, India',
    year: 2019,
    company: 'Opasbizz Infratech Pvt. Ltd.',
    image: 'assets/world_record/eventF.avif',
    images: [
     'assets/world_record/popup_images/4.avif',
     'assets/world_record/popup_images/13.avif'

    ],
    date: '2019-07-09',
    awardedBy: 'Global Infrastructure Records'
  }
];


  selectedRecord: WorldRecord | null = null;
  selectedImageIndex = 0;

  openRecord(record: WorldRecord) {
    this.selectedRecord = record;
    this.selectedImageIndex = 0;
    document.body.style.overflow = 'hidden';
  }

  closeRecord() {
    this.selectedRecord = null;
    document.body.style.overflow = '';
  }

  prevImage() {
    if (this.selectedRecord) {
      this.selectedImageIndex = (this.selectedImageIndex - 1 + this.selectedRecord.images.length) % this.selectedRecord.images.length;
    }
  }

  nextImage() {
    if (this.selectedRecord) {
      this.selectedImageIndex = (this.selectedImageIndex + 1) % this.selectedRecord.images.length;
    }
  }
}

