import { useState } from 'react'
import { Link } from 'react-router-dom'

const INITIAL_DRAFTS = [
  { id: 1, title: 'Morning walk along the harbor breakwater', completed: true },
  { id: 2, title: 'Select frames for October field notes', completed: false },
  { id: 3, title: 'Write captions for stone lane photo series', completed: false },
]

function Dashboard() {
  const [drafts, setDrafts] = useState(INITIAL_DRAFTS)
  const [newDraftTitle, setNewDraftTitle] = useState('')
  const [noteText, setNoteText] = useState('')

  const handleAddDraft = (event) => {
    event.preventDefault()
    const trimmed = newDraftTitle.trim()
    if (!trimmed) {
      return
    }

    setDrafts((prev) => [
      ...prev,
      { id: Date.now(), title: trimmed, completed: false },
    ])
    setNewDraftTitle('')
  }

  const handleToggleDraft = (draftId) => {
    setDrafts((prev) =>
      prev.map((item) =>
        item.id === draftId ? { ...item, completed: !item.completed } : item
      )
    )
  }

  const handleDeleteDraft = (draftId) => {
    setDrafts((prev) => prev.filter((item) => item.id !== draftId))
  }

  const completedCount = drafts.filter((item) => item.completed).length

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Editorial Dashboard</h1>
        <p className="page-subtitle">
          Organize upcoming story drafts, field notes, and quick workspace
          shortcuts.
        </p>
      </div>

      <section className="dashboard-welcome" aria-label="Workspace welcome">
        <div>
          <h2 className="section-heading" style={{ marginBottom: '0.25rem' }}>
            Welcome to your journal desk
          </h2>
          <p className="sidebar-text">
            {drafts.length} items in your draft list ({completedCount} ready for
            review).
          </p>
        </div>
        <div className="dashboard-shortcuts">
          <Link to="/" className="btn btn-outline btn-small">
            View Journal
          </Link>
          <Link to="/login" className="btn btn-outline btn-small">
            Login Page
          </Link>
          <Link to="/signup" className="btn btn-primary btn-small">
            Signup Page
          </Link>
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="panel" aria-labelledby="drafts-heading">
          <h2 id="drafts-heading" className="section-heading">
            Story Drafts &amp; Checklist
          </h2>
          <form className="task-form" onSubmit={handleAddDraft}>
            <label htmlFor="new-draft-input" className="sr-only">
              New story draft
            </label>
            <input
              id="new-draft-input"
              type="text"
              className="form-input"
              placeholder="Add a draft or photo note..."
              value={newDraftTitle}
              onChange={(e) => setNewDraftTitle(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Add
            </button>
          </form>

          {drafts.length === 0 ? (
            <p className="sidebar-text">
              Your draft list is empty. Add an entry above to begin.
            </p>
          ) : (
            <ul className="task-list">
              {drafts.map((item) => (
                <li key={item.id} className="task-item">
                  <label className="task-label">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => handleToggleDraft(item.id)}
                    />
                    <span className={item.completed ? 'task-completed' : ''}>
                      {item.title}
                    </span>
                  </label>
                  <button
                    type="button"
                    className="btn btn-outline btn-small"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => handleDeleteDraft(item.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel" aria-labelledby="notes-heading">
          <h2 id="notes-heading" className="section-heading">
            Field Notes Scratchpad
          </h2>
          <label htmlFor="workspace-notes" className="form-label">
            Quick notes
          </label>
          <textarea
            id="workspace-notes"
            className="notes-textarea"
            placeholder="Jot down location ideas, lens notes, or story outlines..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
          <p className="sidebar-text" style={{ marginTop: '0.55rem' }}>
            {noteText.length} characters
          </p>
        </section>
      </div>
    </>
  )
}

export default Dashboard
