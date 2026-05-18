import { createFileRoute, Link } from '@tanstack/react-router'

import { getPublishedPosts } from '#/lib/blog'

export const Route = createFileRoute('/blog/')({
  loader: () => getPublishedPosts(),
  component: BlogIndex,
})

function BlogIndex() {
  const posts = Route.useLoaderData()

  return (
    <main className="page-shell">
      <header className="page-header">
        <Link to="/" className="brand brand--dark">
          Ilunga Mbuyamba
        </Link>
        <Link className="pill-button" to="/admin">
          Admin
        </Link>
      </header>
      <section className="page-title">
        <p className="section-kicker">Publications</p>
        <h1>Blog et actualites</h1>
        <p>Articles, annonces et notes institutionnelles publies depuis l interface administrative.</p>
      </section>
      <section className="post-list">
        {posts.map((post) => (
          <Link className="post-card post-card--wide" key={post.slug} to="/blog/$slug" params={{ slug: post.slug }}>
            <span>{post.category}</span>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <small>{new Date(post.createdAt).toLocaleDateString('fr-FR')}</small>
          </Link>
        ))}
      </section>
    </main>
  )
}
