import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Accordion({ title, children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <section className={`accordion${isOpen ? ' is-open' : ''}`}>
      <h2 className="accordion-heading">
        <button
          aria-expanded={isOpen}
          className="accordion-trigger"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        >
          <span>{title}</span>
          <ChevronDown aria-hidden="true" size={18} />
        </button>
      </h2>
      {isOpen && <div className="accordion-content">{children}</div>}
    </section>
  )
}
