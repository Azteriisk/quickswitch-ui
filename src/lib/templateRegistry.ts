/**
 * Template Registry
 * Central registry for all available templates
 */

import { TemplateRegistration } from '@/types/template'
import { MinimalTemplate } from '@/components/templates/MinimalTemplate'
import { ModernTemplate } from '@/components/templates/ModernTemplate'
import { GlassTemplate } from '@/components/templates/GlassTemplate'
import { ThreeDTemplate } from '@/components/templates/ThreeDTemplate'

export const templateRegistry: Record<string, TemplateRegistration> = {
  minimal: {
    metadata: {
      id: 'minimal',
      name: 'Minimal',
      description: 'Clean and simple layout with focus on content',
      complexity: 'basic',
      category: 'Classic',
      palette: 'single',
    },
    component: MinimalTemplate,
  },
  
  modern: {
    metadata: {
      id: 'modern',
      name: 'Modern Gradient',
      description: 'Contemporary design with gradient accents and animations',
      complexity: 'intermediate',
      category: 'Contemporary',
      palette: 'dual',
    },
    component: ModernTemplate,
  },
  
  glass: {
    metadata: {
      id: 'glass',
      name: 'Glassmorphism',
      description: 'Frosted glass effect with vibrant backgrounds',
      complexity: 'intermediate',
      category: 'Contemporary',
      palette: 'single',
    },
    component: GlassTemplate,
  },
  
  threeDimensional: {
    metadata: {
      id: 'threeDimensional',
      name: '3D Experience',
      description: 'Immersive 3D layout powered by WebGL (particle field)',
      complexity: '3d',
      category: 'Advanced',
      palette: 'dual',
    },
    component: ThreeDTemplate,
  },
}

export function getTemplate(id: string): TemplateRegistration | undefined {
  return templateRegistry[id]
}

export function getAllTemplates(): TemplateRegistration[] {
  return Object.values(templateRegistry)
}

export function getTemplatesByComplexity(complexity: string): TemplateRegistration[] {
  return Object.values(templateRegistry).filter(
    template => template.metadata.complexity === complexity
  )
}
