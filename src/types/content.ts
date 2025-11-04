/**
 * Content Schema Types
 * These types define the structure of content that can be shared across templates
 */

export type ContentTag = 
  | 'hero'
  | 'headline'
  | 'subheadline'
  | 'description'
  | 'cta'
  | 'feature'
  | 'testimonial'
  | 'gallery'
  | 'footer'
  | 'contact'
  | 'showcase'
  | 'background'
  | 'accent'

export type ContentType = 
  | 'text'
  | 'image'
  | 'video'
  | 'button'
  | 'list'
  | 'card'
  | 'section'

export interface ContentItem {
  id: string
  type: ContentType
  tags: ContentTag[]
  priority?: number // Lower number = higher priority for slot assignment
  
  // Text content
  text?: string
  heading?: string
  subheading?: string
  
  // Media content
  src?: string
  alt?: string
  
  // Interactive content
  href?: string
  label?: string
  
  // List/Card content
  items?: ContentItem[]
  
  // Metadata
  metadata?: Record<string, any>
}

export interface ContentSection {
  id: string
  name: string
  items: ContentItem[]
  tags: ContentTag[]
}

export interface ContentData {
  title: string
  description: string
  sections: ContentSection[]
  globalItems: ContentItem[]
}
