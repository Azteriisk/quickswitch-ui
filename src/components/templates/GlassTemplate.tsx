'use client'

import { TemplateProps } from '@/types/template'
import { getItemsByTags } from '@/lib/contentHelpers'

export function GlassTemplate({ content }: TemplateProps) {
  const heroHeadline = getItemsByTags(content, ['hero', 'headline'])[0]
  const heroSubheadline = getItemsByTags(content, ['hero', 'subheadline'])[0]
  const heroDescription = getItemsByTags(content, ['hero', 'description'])[0]
  const ctaButtons = getItemsByTags(content, ['cta'])
  const features = getItemsByTags(content, ['feature'])
  const testimonials = getItemsByTags(content, ['testimonial'])
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gray-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-gray-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
      </div>
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-32">
          <div className="max-w-4xl mx-auto text-center">
              <div className="backdrop-blur-xl bg-white/70 border border-white/80 dark:bg-white/5 dark:border-white/10 rounded-3xl p-12 shadow-2xl">
                {heroHeadline && (
                <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent drop-shadow-lg"
                    style={{ backgroundImage: 'linear-gradient(90deg, var(--color-primary), var(--color-primary))' }}>
                  {heroHeadline.heading}
                </h1>
              )}
              
              {heroSubheadline && (
                  <p className="text-2xl md:text-3xl text-gray-700/80 dark:text-gray-300 mb-6">
                  {heroSubheadline.text}
                </p>
              )}
              
              {heroDescription && (
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
                  {heroDescription.text}
                </p>
              )}
              
              {ctaButtons.length > 0 && (
                <div className="flex gap-4 justify-center flex-wrap">
                  {ctaButtons.map((cta) => (
                    <a
                      key={cta.id}
                      href={cta.href}
                      className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 backdrop-blur-md ${
                        cta.priority === 1
                          ? 'text-white shadow-lg'
                          : 'bg-white/70 text-gray-900 border-2 border-white/80 hover:bg-white/90 dark:bg-white/10 dark:text-white dark:border-white/30 dark:hover:bg-white/20'
                      }`}
                      style={cta.priority === 1 ? { backgroundImage: 'linear-gradient(90deg, var(--color-primary), var(--color-primary))' } : undefined}
                    >
                      {cta.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        {features.length > 0 && (
          <section className="container mx-auto px-4 py-20">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <div 
                  key={feature.id} 
                    className="backdrop-blur-xl bg-white/70 border border-white/80 dark:bg-white/5 dark:border-white/10 rounded-2xl p-8 hover:bg-white/90 dark:hover:bg-white/10 transition-all transform hover:-translate-y-2 shadow-xl"
                >
                  {feature.metadata?.icon && (
                    <div className="text-5xl mb-4">{feature.metadata.icon}</div>
                  )}
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    {feature.heading}
                  </h3>
                    <p className="text-gray-700 dark:text-gray-300">{feature.text}</p>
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
                    className="backdrop-blur-xl bg-white/70 border border-white/80 dark:bg-white/5 dark:border-white/10 rounded-3xl p-8 hover:bg-white/90 dark:hover:bg-white/10 transition-all shadow-xl"
                >
                  <p className="text-lg text-gray-800 dark:text-white mb-6 italic leading-relaxed">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-200 to-gray-100 dark:from-white/20 dark:to-white/10 backdrop-blur-sm border-2 border-white/60 dark:border-white/20" />
                    <div>
                      <div className="font-bold text-gray-900 dark:text-white text-lg">{testimonial.heading}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.subheading}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
      
      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}
