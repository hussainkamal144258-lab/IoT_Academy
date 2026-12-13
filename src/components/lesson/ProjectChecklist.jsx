import { useState } from 'react'
import { Check } from 'lucide-react'
import { useProgress } from '../../context/progressContext.js'

export default function ProjectChecklist({ items = [], title, projectId }) {
  const {
    completedProjects,
    projectChecklist,
    setProjectChecklist,
  } = useProgress()
  const [localCheckedItems, setLocalCheckedItems] = useState([])
  const checkedItems = projectId
    ? projectChecklist[projectId]
      ?? (completedProjects.includes(projectId) ? items.map((_, index) => index) : [])
    : localCheckedItems

  const toggleItem = (index) => {
    const next = checkedItems.includes(index)
      ? checkedItems.filter((item) => item !== index)
      : [...checkedItems, index]
    if (projectId) {
      setProjectChecklist(projectId, next, items.length)
    } else {
      setLocalCheckedItems(next)
    }
  }

  return (
    <div className="project-checklist">
      {title && <h3>{title}</h3>}
      <ul>
        {items.map((item, index) => {
          const checked = checkedItems.includes(index)
          return (
            <li key={`${index}-${item}`}>
              <label className={checked ? 'checklist-item checked' : 'checklist-item'}>
                <input
                  checked={checked}
                  onChange={() => toggleItem(index)}
                  type="checkbox"
                />
                <span className="checklist-check" aria-hidden="true">
                  {checked && <Check size={14} />}
                </span>
                <span>{item}</span>
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
