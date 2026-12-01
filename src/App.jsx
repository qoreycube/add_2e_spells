import React, { useEffect, useMemo, useState } from 'react'
import SpellRow from './components/SpellRow'
import { CORE_SCHOOLS, parseSchools } from './schools'

async function fetchJson(path){
  const res = await fetch(path)
  if(!res.ok) throw new Error('Failed to load '+path)
  return res.json()
}

export default function App(){
  // theme (dark | light)
  const [theme, setTheme] = useState(() => {
    try{
      return localStorage.getItem('theme') || 'dark'
    }catch(e){ return 'dark' }
  })

  useEffect(()=>{
    try{ localStorage.setItem('theme', theme) }catch(e){}
    document.documentElement.setAttribute('data-theme', theme)
  },[theme])

  const [wizard, setWizard] = useState([])
  const [priest, setPriest] = useState([])
  const [q, setQ] = useState('')
  const [level, setLevel] = useState('all')
  const [klass, setKlass] = useState('all')
  const [school, setSchool] = useState('all')
  useEffect(()=>{
    let mounted = true
    Promise.all([fetchJson('/assets/WizardSpells.json'), fetchJson('/assets/PriestSpells.json')])
      .then(([w,p])=>{
        if(!mounted) return
        setWizard(w.map(s=>({...s, class:'Wizard', schoolList: parseSchools(s.schools)})))
        setPriest(p.map(s=>({...s, class:'Priest', schoolList: parseSchools(s.schools)})))
      })
      .catch(err=>console.error(err))
    return ()=>{ mounted = false }
  },[])

  const all = useMemo(()=> [...wizard, ...priest], [wizard,priest])

  const levels = useMemo(()=>{
    return Array.from(new Set(all.map(s=>s.lvl).filter(Boolean))).sort((a,b)=>a-b)
  },[all])

  // The core schools always come first; anything else found in the data
  // (Tome of Magic schools, elemental schools...) goes in a second group.
  const otherSchools = useMemo(()=>{
    const found = new Set(all.flatMap(s=>s.schoolList))
    return [...found].filter(n=>!CORE_SCHOOLS.includes(n)).sort((a,b)=>a.localeCompare(b))
  },[all])

  const filtered = useMemo(()=>{
    const results = all.filter(s=>{
      if(klass!=='all' && s.class!==klass) return false
      if(level!=='all' && String(s.lvl)!==String(level)) return false
      if(school!=='all' && !s.schoolList.includes(school)) return false
      if(!q) return true
      const hay = (s.name+' '+(s.description||'')+' '+(s.schools||'')).toLowerCase()
      return hay.includes(q.toLowerCase())
    })
    return results.sort((a,b)=>{
      const la = Number.isFinite(Number(a.lvl)) ? Number(a.lvl) : Infinity
      const lb = Number.isFinite(Number(b.lvl)) ? Number(b.lvl) : Infinity
      if(la !== lb) return la - lb
      const na = String(a.name || '').trim()
      const nb = String(b.name || '').trim()
      return na.localeCompare(nb, undefined, { sensitivity: 'base' })
    })
  },[all,klass,level,school,q])

  return (
    <div className="app">
      <button
        className="theme-toggle"
        onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>

      <div className="controls">
        <h1>AD&D 2e Spells</h1>
      </div>
      <div className="controls filter-row">
        <label>
          <select id="classFilter" value={klass} onChange={e=>setKlass(e.target.value)}>
            <option value="all">All Classes</option>
            <option value="Priest">Priest</option>
            <option value="Wizard">Wizard</option>
          </select>
        </label>
        <label>
          <select id="levelFilter" value={level} onChange={e=>setLevel(e.target.value)}>
            <option value="all">All Levels</option>
            {levels.map(l=> <option key={l} value={l}>Level {l}</option>)}
          </select>
        </label>
        <label className="school-filter">
          <select id="schoolFilter" value={school} onChange={e=>setSchool(e.target.value)}>
            <option value="all">All Schools</option>
            <optgroup label="Schools">
              {CORE_SCHOOLS.map(n=> <option key={n} value={n}>{n}</option>)}
            </optgroup>
            {otherSchools.length > 0 && (
              <optgroup label="Other schools">
                {otherSchools.map(n=> <option key={n} value={n}>{n}</option>)}
              </optgroup>
            )}
          </select>
        </label>
      </div>
      <div className="controls">
        <input id="search" placeholder="Search spells or description..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      <main>
        <div id="status">Showing {filtered.length} spells</div>
        <div className="list">
          {filtered.map((s,i)=> <SpellRow key={s.name + '|' + s.class} spell={s} index={i+1} />)}
        </div>
      </main>
      <footer className="site-footer">
        <div>Spell data mirrored from <a href="https://vodabois.fi/2eSpells/" target="_blank" rel="noreferrer">vodabois.fi</a></div>
      </footer>
    </div>
  )
}
