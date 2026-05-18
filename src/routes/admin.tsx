import { createFileRoute, Link, useRouter } from '@tanstack/react-router'
import { Save, Send } from 'lucide-react'
import { useState } from 'react'

import type { BlogPostInput } from '#/lib/blog'
import { createPost, getAllPosts } from '#/lib/blog'

export const Route = createFileRoute('/admin')({
  loader: () => getAllPosts(),
  component: Admin,
})

const emptyPost: BlogPostInput = {
  title: '',
  category: 'Actualite',
  excerpt: '',
  body: '',
  status: 'draft',
}

function Admin() {
  const posts = Route.useLoaderData()
  const router = useRouter()
  const [form, setForm] = useState<BlogPostInput>(emptyPost)
  const [message, setMessage] = useState('')

  async function handleSubmit(status: BlogPostInput['status']) {
    setMessage('Enregistrement...')
    const saved = await createPost({ data: { ...form, status } })
    setForm(emptyPost)
    setMessage(status === 'published' ? `Article publie: ${saved.title}` : `Brouillon cree: ${saved.title}`)
    await router.invalidate()
  }

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="brand brand--dark">
          Ilunga Mbuyamba
        </Link>
        <nav>
          <Link to="/">Site public</Link>
          <Link to="/blog">Blog</Link>
        </nav>
      </aside>
      <section className="admin-main">
        <div className="admin-heading">
          <div>
            <p className="section-kicker">Administration</p>
            <h1>Publier un article</h1>
          </div>
          {message ? <span className="admin-message">{message}</span> : null}
        </div>

        <form className="editor" onSubmit={(event) => event.preventDefault()}>
          <label>
            Titre
            <input
              required
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="Ex: Lancement du Challenge DG Ilunga Mbuyamba"
            />
          </label>
          <label>
            Categorie
            <input
              value={form.category}
              onChange={(event) => setForm({ ...form, category: event.target.value })}
              placeholder="Actualite"
            />
          </label>
          <label>
            Extrait
            <textarea
              required
              value={form.excerpt}
              onChange={(event) => setForm({ ...form, excerpt: event.target.value })}
              placeholder="Resume court visible sur les cartes du blog."
              rows={3}
            />
          </label>
          <label>
            Corps de l article
            <textarea
              required
              value={form.body}
              onChange={(event) => setForm({ ...form, body: event.target.value })}
              placeholder="Texte complet de la publication."
              rows={10}
            />
          </label>
          <div className="editor-actions">
            <button className="pill-button pill-button--muted" type="button" onClick={() => handleSubmit('draft')}>
              <Save size={16} /> Enregistrer brouillon
            </button>
            <button className="pill-button" type="button" onClick={() => handleSubmit('published')}>
              <Send size={16} /> Publier
            </button>
          </div>
        </form>

        <section className="admin-list">
          <h2>Articles existants</h2>
          {posts.map((post) => (
            <article key={post.slug}>
              <strong>{post.title}</strong>
              <span>{post.status}</span>
            </article>
          ))}
        </section>
      </section>
    </main>
  )
}
