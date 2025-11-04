/**
 * Template System Types
 */

import { ContentData } from './content'

export type TemplateComplexity = 'basic' | 'intermediate' | 'advanced' | '3d'

export interface TemplateMetadata {
  id: string
  name: string
  description: string
  complexity: TemplateComplexity
  requiredTags?: string[]
  previewImage?: string
  category?: string
  palette?: 'single' | 'dual'
}

export interface TemplateProps {
  content: ContentData
  className?: string
}

export interface TemplateRegistration {
  metadata: TemplateMetadata
  component: React.ComponentType<TemplateProps>
}
