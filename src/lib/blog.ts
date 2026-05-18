import { createServerFn } from '@tanstack/react-start'

export type BlogPostStatus = 'draft' | 'published'

export type BlogPost = {
  id: string
  slug: string
  title: string
  category: string
  excerpt: string
  body: string
  status: BlogPostStatus
  createdAt: string
  updatedAt: string
}

export type BlogPostInput = {
  title: string
  category: string
  excerpt: string
  body: string
  status: BlogPostStatus
}

function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

async function readPosts() {
  const { readFile } = await import('node:fs/promises')
  const { join } = await import('node:path')
  const postsFile = join(process.cwd(), 'data', 'blog-posts.json')

  try {
    const content = await readFile(postsFile, 'utf-8')
    return JSON.parse(content) as BlogPost[]
  } catch {
    return []
  }
}

async function writePosts(posts: BlogPost[]) {
  const { mkdir, writeFile } = await import('node:fs/promises')
  const { dirname, join } = await import('node:path')
  const postsFile = join(process.cwd(), 'data', 'blog-posts.json')

  await mkdir(dirname(postsFile), { recursive: true })
  await writeFile(postsFile, JSON.stringify(posts, null, 2), 'utf-8')
}

function validatePost(input: unknown): BlogPostInput {
  const candidate = input as Partial<BlogPostInput>

  if (!candidate.title || !candidate.excerpt || !candidate.body) {
    throw new Error('Le titre, l extrait et le contenu sont requis.')
  }

  return {
    title: candidate.title.trim(),
    category: candidate.category?.trim() || 'Actualite',
    excerpt: candidate.excerpt.trim(),
    body: candidate.body.trim(),
    status: candidate.status === 'published' ? 'published' : 'draft',
  }
}

export const getAllPosts = createServerFn().handler(async () => {
  const posts = await readPosts()
  return posts.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})

export const getPublishedPosts = createServerFn().handler(async () => {
  const posts = await readPosts()
  return posts.filter((post) => post.status === 'published').sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})

export const getPostBySlug = createServerFn({ method: 'GET' })
  .inputValidator((slug: unknown) => String(slug))
  .handler(async ({ data }) => {
    const posts = await readPosts()
    return posts.find((post) => post.slug === data) ?? null
  })

export const createPost = createServerFn({ method: 'POST' })
  .inputValidator(validatePost)
  .handler(async ({ data }) => {
    const posts = await readPosts()
    const now = new Date().toISOString()
    const baseSlug = slugify(data.title)
    const sameSlugCount = posts.filter((post) => post.slug === baseSlug || post.slug.startsWith(`${baseSlug}-`)).length
    const slug = sameSlugCount > 0 ? `${baseSlug}-${sameSlugCount + 1}` : baseSlug
    const post: BlogPost = {
      id: crypto.randomUUID(),
      slug,
      ...data,
      createdAt: now,
      updatedAt: now,
    }

    await writePosts([post, ...posts])
    return post
  })
