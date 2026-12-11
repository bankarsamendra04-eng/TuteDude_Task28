import { useState } from 'react'
import { Link } from 'react-router-dom'

const BASE_URL = import.meta.env.BASE_URL

const STORIES = [
  {
    id: 'concrete-pier',
    title: 'Early Light Along the Concrete Pier',
    date: 'October 14',
    category: 'Coastline',
    tags: ['Coastline', 'Morning Light', 'Film'],
    image: `${BASE_URL}images/featured-coast.jpg`,
    imageAlt: 'Quiet concrete pier extending into calm morning ocean water',
    summary:
      'Before the harbor ferries begin their morning crossings, the concrete pier sits completely still above flat water. Walking out to the far end with a 50mm lens reveals how quickly low sunlight shifts the color of wet stone.',
    fullText:
      'By seven o’clock, mist lifts off the breakwater and small ripples break the reflection of the sky. Most frames from this walk were exposed at f/5.6 to keep both the weathered pilings in the foreground and the distant horizon sharp.',
  },
  {
    id: 'afternoon-stone-lane',
    title: 'Shadows Through the Old Stone Lane',
    date: 'October 06',
    category: 'Architecture',
    tags: ['Architecture', 'Field Notes'],
    image: `${BASE_URL}images/story-street.jpg`,
    imageAlt: 'Sunlit stone street with warm afternoon shadows and terracotta walls',
    summary:
      'Narrow streets built centuries ago still regulate afternoon heat better than modern avenues. In late afternoon, angled light cuts across terracotta plaster and worn cobbles in sharp geometric bands.',
    fullText:
      'Waiting twenty minutes at a single corner is often enough to watch a doorway move from full shade into warm reflected light. These quiet architectural details rarely stand out at noon, when overhead sun flattens every texture.',
  },
  {
    id: 'harbor-notebook',
    title: 'Notes on Carrying a Single Prime Lens',
    date: 'September 28',
    category: 'Field Notes',
    tags: ['Field Notes', 'Film', 'Morning Light'],
    image: `${BASE_URL}images/featured-coast.jpg`,
    imageAlt: 'Morning light across calm coastal water and pier',
    summary:
      'Leaving zoom lenses behind simplifies every walk. When your field of view stays fixed, you spend less time adjusting gear and more time noticing where light lands on ordinary surfaces.',
    fullText:
      'Over three weeks of coastal walks, keeping one focal length made framing instinctive. Stepping two paces forward or waiting for a passerby to clear the frame became part of a slower, more deliberate routine.',
  },
]

const ALL_TAGS = ['All', 'Coastline', 'Architecture', 'Morning Light', 'Field Notes', 'Film']

function Home() {
  const [selectedStoryId, setSelectedStoryId] = useState(STORIES[0].id)
  const [activeTag, setActiveTag] = useState('All')
  const [expandedStoryId, setExpandedStoryId] = useState(null)

  const filteredStories =
    activeTag === 'All'
      ? STORIES
      : STORIES.filter((story) => story.tags.includes(activeTag))

  const featuredStory =
    filteredStories.find((story) => story.id === selectedStoryId) ||
    filteredStories[0] ||
    STORIES[0]

  const secondaryStories = filteredStories.filter(
    (story) => story.id !== featuredStory.id
  )

  const isExpanded = expandedStoryId === featuredStory.id

  const handleSelectStory = (storyId) => {
    setSelectedStoryId(storyId)
    setExpandedStoryId(null)
  }

  const handleTagClick = (tag) => {
    setActiveTag(tag)
    setExpandedStoryId(null)
  }

  return (
    <div className="editorial-layout">
      <aside className="editorial-sidebar" aria-label="Journal sidebar">
        <section className="panel" aria-labelledby="about-heading">
          <h2 id="about-heading" className="sidebar-heading">
            About
          </h2>
          <div className="about-profile">
            <div className="about-avatar" aria-hidden="true">
              WM
            </div>
            <div>
              <p className="about-name">Waymark Journal</p>
              <p className="about-role">Photography &amp; Field Notes</p>
            </div>
          </div>
          <p className="sidebar-text">
            A quiet personal journal documenting coastal walks, everyday
            architecture, and natural light studies.
          </p>
        </section>

        <section className="panel" aria-labelledby="popular-heading">
          <h2 id="popular-heading" className="sidebar-heading">
            Popular Posts
          </h2>
          <ul className="popular-posts-list">
            {STORIES.map((story) => (
              <li key={story.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTag('All')
                    handleSelectStory(story.id)
                  }}
                  className={`popular-post-btn ${
                    featuredStory.id === story.id ? 'is-selected' : ''
                  }`}
                >
                  <span className="popular-post-title">{story.title}</span>
                  <span className="popular-post-meta">
                    {story.date} · {story.category}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel" aria-labelledby="tags-heading">
          <h2 id="tags-heading" className="sidebar-heading">
            Tags
          </h2>
          <div className="tag-list">
            {ALL_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagClick(tag)}
                aria-pressed={activeTag === tag}
                className={`tag-chip ${activeTag === tag ? 'is-active' : ''}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </section>
      </aside>

      <div className="editorial-main">
        <article className="featured-article" aria-labelledby="featured-title">
          <div className="featured-photo-wrap">
            <img
              src={featuredStory.image}
              alt={featuredStory.imageAlt}
              className="featured-photo"
            />
          </div>
          <div className="article-body">
            <p className="article-meta">
              {featuredStory.date} · {featuredStory.category}
            </p>
            <h1 id="featured-title" className="article-title">
              {featuredStory.title}
            </h1>
            <p className="article-excerpt">{featuredStory.summary}</p>
            {isExpanded && (
              <p className="article-excerpt">{featuredStory.fullText}</p>
            )}
            <div className="article-actions">
              <button
                type="button"
                className="btn btn-primary"
                aria-expanded={isExpanded}
                onClick={() =>
                  setExpandedStoryId(isExpanded ? null : featuredStory.id)
                }
              >
                {isExpanded ? 'Show Less' : 'Read More'}
              </button>
              <Link to="/dashboard" className="btn btn-outline">
                Open Workspace
              </Link>
            </div>
          </div>
        </article>

        {secondaryStories.slice(0, 1).map((story) => (
          <article key={story.id} className="secondary-story-card">
            <div className="secondary-photo-wrap">
              <img
                src={story.image}
                alt={story.imageAlt}
                className="secondary-photo"
              />
            </div>
            <div>
              <p className="article-meta">
                {story.date} · {story.category}
              </p>
              <h2 className="secondary-title">{story.title}</h2>
              <p className="article-excerpt" style={{ marginBottom: '0.85rem' }}>
                {story.summary}
              </p>
              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={() => handleSelectStory(story.id)}
              >
                Read Story
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Home
