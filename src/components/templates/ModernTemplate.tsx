'use client'

import { TemplateProps } from '@/types/template'
import { getItemsByTags } from '@/lib/contentHelpers'

export function ModernTemplate({ content }: TemplateProps) {
  const heroHeadline = getItemsByTags(content, ['hero', 'headline'])[0]
  const heroSubheadline = getItemsByTags(content, ['hero', 'subheadline'])[0]
  const heroDescription = getItemsByTags(content, ['hero', 'description'])[0]
  const ctaButtons = getItemsByTags(content, ['cta'])
  const features = getItemsByTags(content, ['feature'])
  const showcaseItems = getItemsByTags(content, ['showcase', 'gallery'])
  const testimonials = getItemsByTags(content, ['testimonial'])
  
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 text-gray-900 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 dark:text-white">
      {/* Hero Section with Gradient */}
      <section className="container mx-auto px-4 py-32">
        <div className="max-w-4xl mx-auto text-center">
          {heroHeadline && (
              <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }}>
              {heroHeadline.heading}
            </h1>
          )}
          
          {heroSubheadline && (
              <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 mb-6">
              {heroSubheadline.text}
            </p>
          )}
          
          {heroDescription && (
              <p className="text-lg text-gray-500 dark:text-gray-500 mb-10 max-w-2xl mx-auto">
              {heroDescription.text}
            </p>
          )}
          
          {ctaButtons.length > 0 && (
            <div className="flex gap-4 justify-center flex-wrap">
              {ctaButtons.map((cta) => (
                <a
                  key={cta.id}
                  href={cta.href}
                  className={`px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 ${
                    cta.priority === 1
                        ? 'text-white shadow-lg'
                        : 'bg-white/70 border border-gray-300 hover:bg-white/90 text-gray-900 dark:bg-gray-800/50 dark:border-gray-700 dark:hover:bg-gray-800/70 dark:text-gray-100 backdrop-blur-sm'
                  }`}
                  style={cta.priority === 1 ? { backgroundImage: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' } : undefined}
                >
                  {cta.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Features with Gradient Cards */}
      {features.length > 0 && (
        <section className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.id} 
                  className="bg-white/70 dark:bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:bg-white/90 dark:hover:bg-gray-900/70 transition-all transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {feature.metadata?.icon && (
                  <div className="text-5xl mb-4">{feature.metadata.icon}</div>
                )}
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-gray-200">
                  {feature.heading}
                </h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      
      {/* Showcase Gallery */}
      {showcaseItems.length > 0 && (
        <section className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-3 gap-6">
            {showcaseItems.map((item) => (
              <div 
                key={item.id}
                  className={`h-64 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900 transform hover:scale-105 transition-transform shadow-2xl border border-gray-300 dark:border-gray-800`}
              >
                  <div className="w-full h-full flex items-center justify-center text-gray-600 dark:text-gray-400 font-semibold">
                  {item.alt}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      
      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="container mx-auto px-4 py-20">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id} 
                  className="bg-white/70 dark:bg-gray-900/50 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:bg-white/90 dark:hover:bg-gray-900/70 transition-all"
              >
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 italic leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700" />
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">{testimonial.heading}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-500">{testimonial.subheading}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
