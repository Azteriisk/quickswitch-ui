/**
 * Content Helper Functions
 * Utilities for filtering and mapping content based on tags
 */

import { ContentData, ContentItem, ContentSection, ContentTag } from '@/types/content'

/**
 * Get all content items that match specific tags
 */
export function getItemsByTags(content: ContentData, tags: ContentTag[]): ContentItem[] {
  const allItems: ContentItem[] = [
    ...content.globalItems,
    ...content.sections.flatMap(section => section.items)
  ]
  
  return allItems.filter(item => 
    tags.some(tag => item.tags.includes(tag))
  ).sort((a, b) => (a.priority || 999) - (b.priority || 999))
}

/**
 * Get a single content item by tag (returns highest priority match)
 */
export function getItemByTag(content: ContentData, tag: ContentTag): ContentItem | undefined {
  const items = getItemsByTags(content, [tag])
  return items[0]
}

/**
 * Get a section by its tags
 */
export function getSectionByTags(content: ContentData, tags: ContentTag[]): ContentSection | undefined {
  return content.sections.find(section => 
    tags.some(tag => section.tags.includes(tag))
  )
}

/**
 * Get all sections that include any of the specified tags
 */
export function getSectionsByTags(content: ContentData, tags: ContentTag[]): ContentSection[] {
  return content.sections.filter(section => 
    tags.some(tag => section.tags.includes(tag))
  )
}

/**
 * Get items within a specific section by tags
 */
export function getItemsFromSection(section: ContentSection, tags: ContentTag[]): ContentItem[] {
  return section.items.filter(item => 
    tags.some(tag => item.tags.includes(tag))
  ).sort((a, b) => (a.priority || 999) - (b.priority || 999))
}
