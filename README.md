# Modern UI Showcase

A Next.js 14+ project that showcases multiple modern UI templates with **shared content**. Switch between wildly different layouts (from minimalist to advanced 3D) in real-time while preserving your content structure.

## 🎯 Key Features

- **Live Template Switching**: Change UI layouts on-the-fly without losing content
- **Shared Content Architecture**: Single source of truth for all templates
- **Tag-Based Content Mapping**: Automatic content placement based on semantic tags
- **Multiple Template Styles**:
  - **Minimal**: Clean, classic layout focused on content
  - **Modern Gradient**: Contemporary design with vibrant gradients and animations
  - **Glassmorphism**: Frosted glass effects with dynamic backgrounds
  - **3D Experience**: Immersive 3D layout powered by WebGL (particle field)
- **Type-Safe**: Full TypeScript support throughout
- **Responsive**: All templates work beautifully on any device
 - **Dark-first Theming**: Dark by default with a one-click theme toggle
 - **Palette Controls**: Primary/accent color swatches (dual in supported templates); defaults to `#C4D7F2` and `#1446A0`
 - **3D Interactions**: Particle field with mouse influence, bloom, and DOM collider bounces
- **3D-only Control**: A particle size slider appears in the top bar only when the 3D template is active (persisted). By default, size auto-sets to the smallest in dark mode and largest in light mode until you adjust it per mode.

## 🏗️ Architecture

### Content Schema (`src/types/content.ts`)

The foundation of the system is a flexible content schema with tags and priorities:

```typescript
interface ContentItem {
  id: string
  type: ContentType // 'text' | 'image' | 'button' | 'card' | etc.
  tags: ContentTag[] // ['hero', 'headline', 'cta', etc.]
  priority?: number // Lower = higher priority
  // ... content fields
}
```

**Tags** allow templates to automatically find and arrange content:
- `hero`, `headline`, `subheadline`, `description`
- `cta`, `feature`, `testimonial`, `gallery`
- `contact`, `footer`, `showcase`

### Template System

1. **Template Registry** (`src/lib/templateRegistry.ts`): Central registration of all templates with metadata
2. **Template Components** (`src/components/templates/`): Individual layout implementations
3. **Content Helpers** (`src/lib/contentHelpers.ts`): Utilities to filter and map content by tags
4. **Template Renderer** (`src/components/TemplateRenderer.tsx`): Dynamic template loading
5. **Template Switcher** (`src/components/TemplateSwitcher.tsx`): Fixed UI for switching templates

### How Content Mapping Works

Each template queries content using helper functions:

```typescript
// Get all items tagged as 'feature'
const features = getItemsByTags(content, ['feature'])

// Get the highest priority 'hero' headline
const heroHeadline = getItemsByTags(content, ['hero', 'headline'])[0]
```

Templates decide how to render the content, while the content structure remains consistent.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start switching between templates!

Controls (3D Experience):

- Use the top-bar particle size slider when the 3D template is selected. The value is saved between sessions.
  - Auto defaults: smallest in dark mode, largest in light mode until you adjust it in each mode.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
modern-site/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Home page with template switcher
│   │   └── globals.css          # Global styles
│   │
│   ├── components/
│   │   ├── templates/           # Template implementations
│   │   │   ├── MinimalTemplate.tsx
│   │   │   ├── ModernTemplate.tsx
│   │   │   ├── GlassTemplate.tsx
│   │   │   ├── ThreeDTemplate.tsx
│   │   │   └── 3d/
│   │   │       └── WebGLScene3D.tsx  # WebGL particle scene (Three.js under the hood)
│   │   ├── TemplateRenderer.tsx # Template loader
│   │   └── TemplateSwitcher.tsx # Top-bar UI
│   │
│   ├── types/                   # TypeScript definitions
│   │   ├── content.ts           # Content schema types
│   │   └── template.ts          # Template types
│   │
│   ├── lib/                     # Utilities
│   │   ├── contentHelpers.ts   # Content filtering/mapping
│   │   └── templateRegistry.ts # Template registration
│   │
│   └── data/                    # Content data
│       └── sampleContent.ts     # Sample content with tags
│
├── .github/
│   └── copilot-instructions.md  # Project-specific AI instructions
└── package.json
```

## 🎨 Adding New Templates

1. **Create the template component** in `src/components/templates/`:

```typescript
'use client'

import { TemplateProps } from '@/types/template'
import { getItemsByTags } from '@/lib/contentHelpers'

export function MyCustomTemplate({ content }: TemplateProps) {
  const heroHeadline = getItemsByTags(content, ['hero', 'headline'])[0]
  const features = getItemsByTags(content, ['feature'])
  
  return (
    <div>
      {heroHeadline && <h1>{heroHeadline.heading}</h1>}
      {/* Your custom layout */}
    </div>
  )
}
```

2. **Register it** in `src/lib/templateRegistry.ts`:

```typescript
import { MyCustomTemplate } from '@/components/templates/MyCustomTemplate'

export const templateRegistry = {
  // ... existing templates
  myCustom: {
    metadata: {
      id: 'myCustom',
      name: 'My Custom Layout',
      description: 'Your custom template description',
      complexity: 'intermediate',
      category: 'Custom',
    },
    component: MyCustomTemplate,
  },
}
```

3. **It's automatically available** in the template switcher!

## 📝 Customizing Content

Edit `src/data/sampleContent.ts` to change the content. The structure uses sections and items:

```typescript
{
  title: 'My Site',
  sections: [
    {
      id: 'hero-section',
      tags: ['hero'],
      items: [
        {
          id: 'main-headline',
          type: 'text',
          tags: ['hero', 'headline'],
          heading: 'My Amazing Headline',
          priority: 1,
        },
        // More items...
      ],
    },
  ],
  globalItems: [
    // Items available to all sections (CTAs, etc.)
  ],
}
```

## 🎯 Use Cases

- **Portfolio Sites**: Showcase your work in multiple visual styles
- **Product Launches**: Test different landing page designs with same content
- **Client Presentations**: Show multiple design directions instantly
- **Design Systems**: Demonstrate template variations
- **Marketing**: A/B test layouts without content duplication

## 🛠️ Technologies

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **WebGL (via Three.js)** - 3D graphics

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Three.js Documentation](https://threejs.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

This is a portfolio/showcase project, but feel free to fork and customize it for your needs!

## 📄 License

MIT

