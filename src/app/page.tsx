'use client'

import { useState } from 'react'
import { TemplateSwitcher } from '@/components/TemplateSwitcher'
import { TemplateRenderer } from '@/components/TemplateRenderer'
import { sampleContent } from '@/data/sampleContent'

export default function Home() {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('minimal')

  return (
    <div className="min-h-screen">
      <TemplateSwitcher 
        selectedTemplateId={selectedTemplateId}
        onTemplateChange={setSelectedTemplateId}
      />
      <TemplateRenderer 
        templateId={selectedTemplateId}
        content={sampleContent}
      />
    </div>
  )
}
