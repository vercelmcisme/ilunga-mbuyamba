import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Newspaper,
} from 'lucide-react'
import type { CSSProperties } from 'react'
import { useEffect, useMemo, useState } from 'react'

import { getPublishedPosts } from '#/lib/blog'

export const Route = createFileRoute('/')({
  loader: () => getPublishedPosts(),
  component: Home,
})

const slides = [
  {
    eyebrow: 'Gouvernance academique',
    title: 'Conduire l ISTA-Kinshasa vers une nouvelle cadence scientifique',
    summary:
      'Une vision orientee innovation, excellence technique et impact direct sur les etudiants, les enseignants et les partenaires.',
    meta: 'Directeur General',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=85',
  },
  {
    eyebrow: 'Recherche appliquee',
    title: 'Relier genie informatique, IA et besoins reels du pays',
    summary:
      'Des travaux et encadrements autour de l intelligence artificielle, des reseaux, du traitement d images et des systemes numeriques.',
    meta: 'Professeur de genie informatique',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=85',
  },
  {
    eyebrow: 'Formation technique',
    title: 'Former des profils solides pour l industrie et les infrastructures',
    summary:
      'Un ancrage dans les sciences de l ingenieur, avec une attention forte aux competences utiles, mesurables et deployables.',
    meta: 'ISTA-Kinshasa',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85',
  },
]

function Home() {
  const posts = Route.useLoaderData()
  const [active, setActive] = useState(0)
  const slide = slides[active]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [])

  const featuredPosts = useMemo(() => posts.slice(0, 3), [posts])

  return (
    <main className="site-shell">
      <section className="hero" style={{ '--hero-image': `url(${slide.image})` } as CSSProperties}>
        <div className="hero__shade" />
        <header className="nav">
          <Link to="/" className="brand">
            Ilunga Mbuyamba
          </Link>
          <nav className="nav__links" aria-label="Navigation principale">
            <a href="#parcours">Parcours</a>
            <a href="#vision">Vision</a>
            <Link to="/blog">Blog</Link>
            <Link to="/admin">Admin</Link>
          </nav>
          <a className="pill-button pill-button--light" href="mailto:contact@ista.ac.cd">
            Contact <ArrowRight size={16} />
          </a>
        </header>

        <div className="hero__content">
          <div className="hero__copy">
            <p className="eyebrow">{slide.eyebrow}</p>
            <h1>Prof. Dr Ir. Elisee Ilunga Mbuyamba</h1>
            <p>
              Directeur General de l Institut Superieur des Techniques Appliquees de Kinshasa,
              chercheur en genie informatique et en intelligence artificielle appliquee.
            </p>
            <div className="hero__actions">
              <a className="pill-button" href="#vision">
                Explorer la vision <ArrowRight size={16} />
              </a>
              <Link className="text-button" to="/blog">
                Lire les publications
              </Link>
            </div>
          </div>

          <div className="hero-card" aria-live="polite">
            <p>{String(active + 1).padStart(2, '0')}</p>
            <h2>{slide.title}</h2>
            <span>{slide.summary}</span>
            <strong>{slide.meta}</strong>
          </div>
        </div>

        <div className="carousel-panel" aria-label="Selection du carrousel">
          <button
            className="icon-button"
            type="button"
            onClick={() => setActive((active - 1 + slides.length) % slides.length)}
            aria-label="Image precedente"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="carousel-panel__items">
            {slides.map((item, index) => (
              <button
                className={index === active ? 'thumb thumb--active' : 'thumb'}
                key={item.title}
                type="button"
                onClick={() => setActive(index)}
              >
                <img src={item.image} alt="" />
                <span>{item.meta}</span>
              </button>
            ))}
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={() => setActive((active + 1) % slides.length)}
            aria-label="Image suivante"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      <section className="split-section" id="parcours">
        <div>
          <p className="section-kicker">Parcours</p>
          <h2>Une trajectoire entre recherche, direction academique et transformation numerique.</h2>
        </div>
        <div className="profile-grid">
          <article>
            <GraduationCap />
            <h3>Doctorat en genie electrique</h3>
            <p>Formation doctorale a l Universite de Guanajuato, avec des travaux en imagerie biomedicale.</p>
          </article>
          <article>
            <Building2 />
            <h3>Direction de l ISTA</h3>
            <p>Passage de SGA a Directeur General, au coeur de la gouvernance de l ISTA-Kinshasa.</p>
          </article>
          <article>
            <BookOpen />
            <h3>Recherche appliquee</h3>
            <p>Axes publics autour de l IA, des reseaux multiservices, des images medicales et des systemes embarques.</p>
          </article>
        </div>
      </section>

      <section className="process-section" id="vision">
        <div className="process-heading">
          <p className="section-kicker">Vision</p>
          <h2>Des priorites lisibles pour une institution technique moderne.</h2>
        </div>
        {['Excellence academique', 'Recherche utile', 'Partenariats solides', 'Insertion professionnelle'].map(
          (item, index) => (
            <article className={index === 1 ? 'process-row process-row--active' : 'process-row'} key={item}>
              <strong>{String(index + 1).padStart(2, '0')}</strong>
              <h3>{item}</h3>
              <p>
                {index === 0
                  ? 'Renforcer la qualite des enseignements et la rigueur des filieres.'
                  : index === 1
                    ? 'Orienter les projets vers les problemes industriels, sanitaires et numeriques concrets.'
                    : index === 2
                      ? 'Ouvrir davantage l institution aux cooperations techniques et scientifiques.'
                      : 'Former des diplomes prets pour les besoins actuels du marche.'}
              </p>
            </article>
          ),
        )}
      </section>

      <section className="blog-preview">
        <div className="blog-preview__header">
          <div>
            <p className="section-kicker">Blog</p>
            <h2>Actualites et prises de parole</h2>
          </div>
          <Link className="pill-button" to="/blog">
            Tout lire <Newspaper size={16} />
          </Link>
        </div>
        <div className="post-grid">
          {featuredPosts.map((post) => (
            <Link className="post-card" key={post.slug} to="/blog/$slug" params={{ slug: post.slug }}>
              <span>{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
