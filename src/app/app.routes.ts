import { Routes } from '@angular/router';

const ORIGIN = 'https://opasinfra.com';

export const routes: Routes = [
  {
    path: '',
    title: 'Home',
    loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent),
    data: {
      description: 'Opasbizz Infratech Pvt Ltd — EPC, civil & infrastructure projects in India. Based in Noida, Uttar Pradesh.',
      canonical: `${ORIGIN}/`
    }
  },
  {
    path: 'about',
    title: 'About Us',
    loadComponent: () =>
      import('./pages/about/about.component').then(m => m.AboutComponent),
    data: {
      description: 'Learn about Opasbizz Infratech Pvt Ltd — mission, leadership, values, and capabilities.',
      canonical: `${ORIGIN}/about`
    }
  },
  {
    path: 'about/strength',
    title: 'Our Strengths - Opas Infra',
    loadComponent: () => import('./pages/strength/strength.component').then(m => m.StrengthComponent),
    data: {
      description: 'Core strengths of Opasbizz Infratech Pvt Ltd — engineering, safety, quality, and delivery.',
      canonical: `${ORIGIN}/about/strength`
    }
  },
  {
    path: 'services',
    title: 'Our Services',
    loadComponent: () =>
      import('./pages/services/services.component').then(m => m.ServicesComponent),
    data: {
      description: 'Explore infrastructure and construction services by Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/services`
    }
  },
  // {
  //   path: 'projects',
  //   loadComponent: () =>
  //     import('./pages/projects/projects.component').then(m => m.ProjectsComponent)
  // },
  {
    path: 'projects/ongoing',
    title: 'Ongoing Projects',
    loadComponent: () =>
      import('./components/projects/ongoing_project/ongoing.component').then((m) => m.OngoingComponent),
    data: {
      description: 'View ongoing infrastructure projects by Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/projects/ongoing`
    }
  },
  {
    path: 'projects/road',
    title: 'Road Projects',
    loadComponent: () =>
      import('./components/projects/road-project/road-project.component').then(m => m.RoadProjectComponent),
    data: {
      description: 'Road infrastructure projects by Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/projects/road`
    }
  }, 
  {
    path: 'projects/bridge',
    title: 'Bridge Projects',
    loadComponent: () =>
      import('./components/projects/bridge-project/bridge-project.component').then(m => m.BridgeProjectComponent),
    data: {
      description: 'Bridge and structural projects by Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/projects/bridge`
    }
  },
  {
    path: 'projects/building',
    title: 'Building Projects',
    loadComponent: () =>
      import('./components/projects/building-project/building-project.component').then(m => m.BuildingProjectComponent),
    data: {
      description: 'Building and civil construction projects by Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/projects/building`
    }
  },
  {
    path: 'projects/completed',
    title: 'Completed Projects',
    loadComponent: () =>
      import('./components/projects/completed_project/completed.component').then((m) => m.CompletedComponent),
    data: {
      description: 'Completed infrastructure projects by Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/projects/completed`
    }
  },
  {
    path: 'register',
    title: 'Register',
    loadComponent: () =>
      import('./pages/register/register.component').then(m => m.RegisterComponent),
    data: {
      description: 'Create your account with Opasbizz.',
      canonical: `${ORIGIN}/register`,
      robots: 'noindex,follow'
    }
  },
  {
    path: 'login',
    title: 'Login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
    data: {
      description: 'Login to your Opasbizz account.',
      canonical: `${ORIGIN}/login`,
      robots: 'noindex,follow'
    }
  },
  {
    path: 'reset-password',
    title: 'Reset Password',
    loadComponent: () => import('./app/auth/reset-password/reset-password.component').then(m => m.ResetPasswordComponent),
    data: {
      description: 'Reset your Opasbizz account password.',
      canonical: `${ORIGIN}/reset-password`,
      robots: 'noindex,follow'
    }
  },
  {
    path: 'forgot-password',
    title: 'Forgot Password',
    loadComponent: () => import('./app/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent),
    data: {
      description: 'Recover your Opasbizz account.',
      canonical: `${ORIGIN}/forgot-password`,
      robots: 'noindex,follow'
    }
  },
  {
    path: 'contact',
    title: 'Contact Us',
    loadComponent: () =>
      import('./pages/contact/contact.component').then(m => m.ContactComponent),
    data: {
      description: 'Contact Opasbizz Infratech Pvt Ltd — address, email, phone for inquiries.',
      canonical: `${ORIGIN}/contact`
    }
  },
  {
    path: 'events',
    title: 'Events & Exhibitions',
    loadComponent: () => import('./pages/events/events.component').then(m => m.EventsComponent),
    data: {
      description: 'Events and exhibitions by Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/events`
    }
  },
  {
    path: 'world-record',
    title: 'World Record',
    loadComponent: () => import('./pages/world_record/world-record.component').then(m => m.WorldRecordComponent),
    data: {
      description: 'World record achievements by Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/world-record`
    }
  },
  {
    path: 'news-media',
    title: 'News & Media',
    loadComponent: () => import('./pages/news_media/news-media.component').then(m => m.NewsMediaComponent),
    data: {
      description: 'Latest news and media coverage of Opasbizz Infratech Pvt Ltd.',
      canonical: `${ORIGIN}/news-media`
    }
  },
  {
    path: 'career',
    title: 'Careers',
    loadComponent: () => import('./pages/career/career.component').then(m => m.CareerComponent),
    data: {
      description: 'Careers at Opasbizz Infratech Pvt Ltd — join our team.',
      canonical: `${ORIGIN}/career`
    }
  },
  // {
  //   path: 'certificates',
  //   title: 'Certificates',
  //   loadComponent: () => import('./pages/certificate/certificates.component').then(m => m.CertificatesComponent),
  //   data: {
  //     description: 'Licenses and certificates of Opasbizz Infratech Pvt Ltd.',
  //     canonical: `${ORIGIN}/certificates`
  //   }
  // },
  { path: 'media', loadComponent:()=> import('./media/media.component').then(m=>m.MediaComponent) },
  {
    path: '**',
    title: 'Page Not Found',
    loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent),
    data: {
      description: '404 - Page not found on Opasbizz Infratech Pvt Ltd website.',
      canonical: `${ORIGIN}/404`,
      robots: 'noindex,follow'
    }
  }
];
 