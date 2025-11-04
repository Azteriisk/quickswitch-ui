'use client'

import { TemplateProps } from '@/types/template'
import { getItemsByTags, getSectionByTags } from '@/lib/contentHelpers'

export function MinimalTemplate({ content }: TemplateProps) {
  const heroSection = getSectionByTags(content, ['hero'])
  const heroHeadline = getItemsByTags(content, ['hero', 'headline'])[0]
  const heroSubheadline = getItemsByTags(content, ['hero', 'subheadline'])[0]
  const heroDescription = getItemsByTags(content, ['hero', 'description'])[0]
  
  const ctaButtons = getItemsByTags(content, ['cta'])
  const features = getItemsByTags(content, ['feature'])
  const testimonials = getItemsByTags(content, ['testimonial'])
  
  return (
      <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          {heroHeadline && (
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {heroHeadline.heading}
            </h1>
          )}
          
          {heroSubheadline && (
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-500 mb-4">
              {heroSubheadline.text}
            </p>
          )}
          
          {heroDescription && (
              <p className="text-lg text-gray-500 dark:text-gray-600 mb-8">
              {heroDescription.text}
            </p>
          )}
          
          {ctaButtons.length > 0 && (
            <div className="flex gap-4 justify-center flex-wrap">
              {ctaButtons.map((cta) => (
                <a
                  key={cta.id}
                  href={cta.href}
                  className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                    cta.priority === 1
                      ? 'text-white'
                      : 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-700'
                  }`}
                  style={cta.priority === 1 ? { backgroundImage: 'linear-gradient(90deg, var(--color-primary), var(--color-primary))' } : undefined}
                >
                  {cta.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Features Section */}
      {features.length > 0 && (
          <section className="container mx-auto px-4 py-20 border-t border-gray-200 dark:border-gray-900">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.id} className="text-center">
                {feature.metadata?.icon && (
                  <div className="text-4xl mb-4">{feature.metadata.icon}</div>
                )}
                <h3 className="text-xl font-semibold mb-2">{feature.heading}</h3>
                  <p className="text-gray-600 dark:text-gray-500">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      
      {/* Testimonials Section */}
      {testimonials.length > 0 && (
          <section className="container mx-auto px-4 py-20 border-t border-gray-200 dark:border-gray-900">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="border border-gray-200 dark:border-gray-900 rounded-lg p-6 bg-white dark:bg-gray-950">
                  <p className="text-gray-700 dark:text-gray-400 mb-4 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="font-semibold">{testimonial.heading}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-600">{testimonial.subheading}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
