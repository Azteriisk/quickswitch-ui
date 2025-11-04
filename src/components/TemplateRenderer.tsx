'use client'

import { getTemplate } from '@/lib/templateRegistry'
import { ContentData } from '@/types/content'

interface TemplateRendererProps {
  templateId: string
  content: ContentData
}

export function TemplateRenderer({ templateId, content }: TemplateRendererProps) {
  const template = getTemplate(templateId)
  
  if (!template) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-600 mb-4">Template Not Found</h1>
          <p className="text-gray-600">The template &quot;{templateId}&quot; could not be loaded.</p>
        </div>
      </div>
    )
  }
  
  const TemplateComponent = template.component
  
  return (
    <div className="pt-24">
      <TemplateComponent content={content} />
    </div>
  )
}
