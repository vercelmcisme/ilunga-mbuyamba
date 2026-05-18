import { createFileRoute, Link, notFound } from '@tanstack/react-router'

import { getPostBySlug } from '#/lib/blog'

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ params }) => {
    const post = await getPostBySlug({ data: params.slug })

    if (!post || post.status !== 'published') {
      throw notFound()
    }

    return post
  },
  component: BlogPost,
})

function BlogPost() {
  const post = Route.useLoaderData()

  return (
    <main className="page-shell">
      <header className="page-header">
        <Link to="/" className="brand brand--dark">
          Ilunga Mbuyamba
        </Link>
        <Link className="text-button text-button--dark" to="/blog">
          Retour au blog
        </Link>
      </header>
      <article className="article">
        <p className="section-kicker">{post.category}</p>
        <h1>{post.title}</h1>
        <p className="article__excerpt">{post.excerpt}</p>
        <div className="article__body">
          {post.body.split('\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  )
}
