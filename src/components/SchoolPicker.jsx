import React, { useEffect, useRef, useState } from 'react'

// A dropdown of checkboxes for picking any number of schools. An empty
// selection means "All Schools".
export default function SchoolPicker({core, other, selected, onChange}){
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  // Close when tapping outside the picker or pressing Escape.
  useEffect(()=>{
    if(!open) return
    const onDown = e => { if(ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const onKey = e => { if(e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return ()=>{
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  },[open])

  const ordered = [...core, ...other].filter(n => selected.includes(n))
  const label = ordered.length === 0 ? 'All Schools'
    : ordered.length <= 2 ? ordered.join(', ')
    : `${ordered.length} schools`

  const toggle = name => onChange(
    selected.includes(name) ? selected.filter(n => n !== name) : [...selected, name]
  )

  const group = (title, names) => names.length > 0 && (
    <fieldset className="picker-group">
      <legend>{title}</legend>
      {names.map(name => (
        <label key={name} className="picker-option">
          <input type="checkbox" checked={selected.includes(name)} onChange={()=>toggle(name)} />
          <span>{name}</span>
        </label>
      ))}
    </fieldset>
  )

  return (
    <div className="school-filter" ref={ref}>
      <button
        type="button"
        id="schoolFilter"
        className={'picker-button' + (ordered.length ? ' active' : '')}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={()=>setOpen(o => !o)}
      >
        <span className="picker-label">{label}</span>
        <span className="picker-chevron" aria-hidden="true" />
      </button>
      {open && (
        <div className="picker-panel" role="group" aria-label="Schools">
          <div className="picker-scroll">
            {group('Schools', core)}
            {group('Other schools', other)}
          </div>
          <div className="picker-actions">
            <button type="button" onClick={()=>onChange([])} disabled={selected.length === 0}>Clear</button>
            <button type="button" className="primary" onClick={()=>setOpen(false)}>Done</button>
          </div>
        </div>
      )}
    </div>
  )
}
