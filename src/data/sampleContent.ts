/**
 * Sample content data that will be used across all templates
 */

import { ContentData } from '@/types/content'

export const sampleContent: ContentData = {
  title: 'Modern UI Showcase',
  description: 'Explore different modern UI implementations with shared content',
  
  globalItems: [
    {
      id: 'main-cta',
      type: 'button',
      tags: ['cta'],
      label: 'Get Started',
      href: '#contact',
      priority: 1,
    },
    {
      id: 'secondary-cta',
      type: 'button',
      tags: ['cta'],
      label: 'Learn More',
      href: '#features',
      priority: 2,
    },
  ],
  
  sections: [
    {
      id: 'hero-section',
      name: 'Hero',
      tags: ['hero'],
      items: [
        {
          id: 'hero-headline',
          type: 'text',
          tags: ['hero', 'headline'],
          heading: 'Build Modern Experiences',
          priority: 1,
        },
        {
          id: 'hero-subheadline',
          type: 'text',
          tags: ['hero', 'subheadline'],
          text: 'Create stunning user interfaces with cutting-edge design patterns',
          priority: 2,
        },
        {
          id: 'hero-description',
          type: 'text',
          tags: ['hero', 'description'],
          text: 'Our modern UI templates adapt to your content while maintaining beautiful, functional design across all devices.',
          priority: 3,
        },
      ],
    },
    
    {
      id: 'features-section',
      name: 'Features',
      tags: ['feature'],
      items: [
        {
          id: 'feature-1',
          type: 'card',
          tags: ['feature'],
          heading: 'Responsive Design',
          text: 'Layouts that work perfectly on any screen size',
          metadata: { icon: '📱' },
          priority: 1,
        },
        {
          id: 'feature-2',
          type: 'card',
          tags: ['feature'],
          heading: 'Modern Animations',
          text: 'Smooth, performant animations that enhance UX',
          metadata: { icon: '✨' },
          priority: 2,
        },
        {
          id: 'feature-3',
          type: 'card',
          tags: ['feature'],
          heading: '3D Capabilities',
          text: 'Advanced 3D graphics powered by WebGL',
          metadata: { icon: '🎨' },
          priority: 3,
        },
        {
          id: 'feature-4',
          type: 'card',
          tags: ['feature'],
          heading: 'Type Safe',
          text: 'Built with TypeScript for reliability',
          metadata: { icon: '🛡️' },
          priority: 4,
        },
      ],
    },
    
    {
      id: 'showcase-section',
      name: 'Showcase',
      tags: ['showcase', 'gallery'],
      items: [
        {
          id: 'showcase-1',
          type: 'image',
          tags: ['showcase', 'gallery'],
          alt: 'Modern gradient background',
          metadata: { color: 'from-purple-500 to-pink-500' },
          priority: 1,
        },
        {
          id: 'showcase-2',
          type: 'image',
          tags: ['showcase', 'gallery'],
          alt: 'Sleek interface design',
          metadata: { color: 'from-blue-500 to-cyan-500' },
          priority: 2,
        },
        {
          id: 'showcase-3',
          type: 'image',
          tags: ['showcase', 'gallery'],
          alt: 'Dynamic 3D elements',
          metadata: { color: 'from-green-500 to-teal-500' },
          priority: 3,
        },
      ],
    },
    
    {
      id: 'testimonials-section',
      name: 'Testimonials',
      tags: ['testimonial'],
      items: [
        {
          id: 'testimonial-1',
          type: 'card',
          tags: ['testimonial'],
          text: 'The template switching feature is incredible. I can showcase my work in multiple styles effortlessly.',
          heading: 'Sarah Chen',
          subheading: 'UI/UX Designer',
          priority: 1,
        },
        {
          id: 'testimonial-2',
          type: 'card',
          tags: ['testimonial'],
          text: 'Having shared content across templates saves so much time. The architecture is brilliant.',
          heading: 'Marcus Rodriguez',
          subheading: 'Frontend Developer',
          priority: 2,
        },
      ],
    },
    
    {
      id: 'contact-section',
      name: 'Contact',
      tags: ['contact', 'footer'],
      items: [
        {
          id: 'contact-heading',
          type: 'text',
          tags: ['contact', 'headline'],
          heading: 'Get In Touch',
          priority: 1,
        },
        {
          id: 'contact-description',
          type: 'text',
          tags: ['contact', 'description'],
          text: 'Ready to build something amazing together?',
          priority: 2,
        },
      ],
    },
  ],
}
