import { useMemo, useState } from 'react'
import { Check, Pencil, Plus, Save, Trash2, X } from 'lucide-react'
import { useLanguage } from '../../context/languageContext.js'
import { useProgress } from '../../context/progressContext.js'

const blankForm = { kind: 'note', title: '', content: '', tag: '', lessonId: '' }

export default function NotesManager({ lessonId }) {
  const { language, isRTL, ui } = useLanguage()
  const {
    customNotes,
    addCustomNote,
    updateCustomNote,
    deleteCustomNote,
  } = useProgress()
  const text = ui.progressPage.customNotes
  const [form, setForm] = useState(blankForm)
  const [editingId, setEditingId] = useState(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const numberFormat = useMemo(() => new Intl.NumberFormat(language), [language])
  const visibleNotes = customNotes.filter((item) =>
    lessonId ? item.lessonId === String(lessonId) : true,
  )

  function submitForm(event) {
    event.preventDefault()
    const saved = { ...form, title: form.title.trim(), content: form.content.trim(), tag: form.tag.trim() }
    if (editingId) {
      updateCustomNote(editingId, saved)
    } else {
      addCustomNote(saved)
    }
    setForm(blankForm)
    setEditingId(null)
  }

  function startEditing(item) {
    setEditingId(item.id)
    setConfirmDeleteId(null)
    setForm({
      kind: item.kind,
      title: item.title,
      content: item.content,
      tag: item.tag,
      lessonId: item.lessonId,
    })
  }

  function cancelEditing() {
    setEditingId(null)
    setForm(blankForm)
  }

  return (
    <section className="notes-manager card" dir={isRTL ? 'rtl' : 'ltr'}>
      <header className="notes-manager-header">
        <div>
          <p className="eyebrow">{text.eyebrow}</p>
          <h2>{text.title}</h2>
          <p>{text.description}</p>
        </div>
      </header>

      <form className="notes-form" onSubmit={submitForm}>
        <div className="notes-form-grid">
          <label>
            <span>{text.typeLabel}</span>
            <select
              value={form.kind}
              onChange={(event) => setForm((current) => ({ ...current, kind: event.target.value }))}
            >
              <option value="note">{text.types.note}</option>
              <option value="project">{text.types.project}</option>
              <option value="checklist">{text.types.checklist}</option>
            </select>
          </label>
          <label>
            <span>{text.lessonLabel}</span>
            <select
              value={form.lessonId}
              onChange={(event) => setForm((current) => ({ ...current, lessonId: event.target.value }))}
            >
              <option value="">{text.anyLesson}</option>
              {Array.from({ length: 20 }, (_, index) => index + 1).map((id) => (
                <option key={id} value={String(id)}>
                  {text.lesson} {numberFormat.format(id)}
                </option>
              ))}
            </select>
          </label>
          <label className="notes-form-wide">
            <span>{text.titleLabel}</span>
            <input
              maxLength={120}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              placeholder={text.titlePlaceholder}
              required
              value={form.title}
            />
          </label>
          <label>
            <span>{text.tagLabel}</span>
            <input
              maxLength={50}
              onChange={(event) => setForm((current) => ({ ...current, tag: event.target.value }))}
              placeholder={text.tagPlaceholder}
              value={form.tag}
            />
          </label>
          <label className="notes-form-wide">
            <span>{text.contentLabel}</span>
            <textarea
              maxLength={2000}
              onChange={(event) => setForm((current) => ({ ...current, content: event.target.value }))}
              placeholder={text.contentPlaceholder}
              rows={3}
              value={form.content}
            />
          </label>
        </div>
        <div className="notes-form-actions">
          <button className="btn btn-primary" type="submit">
            {editingId ? <Save aria-hidden="true" size={17} /> : <Plus aria-hidden="true" size={17} />}
            {editingId ? text.save : text.add}
          </button>
          {editingId && (
            <button className="btn btn-outline" onClick={cancelEditing} type="button">
              <X aria-hidden="true" size={17} />
              {text.cancel}
            </button>
          )}
        </div>
      </form>

      {visibleNotes.length === 0 ? (
        <p className="notes-empty-state" role="status">{text.empty}</p>
      ) : (
        <ul className="notes-list">
          {visibleNotes.map((item) => (
            <li className={`note-card${item.completed ? ' completed' : ''}`} key={item.id}>
              <div className="note-card-copy">
                <div className="note-card-meta">
                  <span className="badge badge-blue">{text.types[item.kind]}</span>
                  {item.tag && <span className="badge badge-green">{item.tag}</span>}
                  {item.lessonId && (
                    <span className="note-lesson-label">
                      {text.lesson} <bdi>{numberFormat.format(Number(item.lessonId))}</bdi>
                    </span>
                  )}
                </div>
                <h3>{item.title}</h3>
                {item.content && <p>{item.content}</p>}
              </div>
              {item.kind === 'checklist' && (
                <label className="note-check-control">
                  <input
                    checked={item.completed}
                    onChange={(event) => updateCustomNote(item.id, { completed: event.target.checked })}
                    type="checkbox"
                  />
                  <span><Check aria-hidden="true" size={15} /></span>
                  <span>{item.completed ? text.checked : text.check}</span>
                </label>
              )}
              <div className="notes-item-actions">
                <button className="btn btn-outline btn-small" onClick={() => startEditing(item)} type="button">
                  <Pencil aria-hidden="true" size={15} />
                  {text.edit}
                </button>
                {confirmDeleteId === item.id ? (
                  <>
                    <span className="notes-delete-confirm">{text.confirmDelete}</span>
                    <button
                      className="btn btn-danger btn-small"
                      onClick={() => {
                        deleteCustomNote(item.id)
                        setConfirmDeleteId(null)
                        if (editingId === item.id) cancelEditing()
                      }}
                      type="button"
                    >
                      {text.delete}
                    </button>
                    <button className="btn btn-outline btn-small" onClick={() => setConfirmDeleteId(null)} type="button">
                      {text.cancel}
                    </button>
                  </>
                ) : (
                  <button
                    className="btn btn-outline btn-small"
                    onClick={() => setConfirmDeleteId(item.id)}
                    type="button"
                  >
                    <Trash2 aria-hidden="true" size={15} />
                    {text.delete}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
