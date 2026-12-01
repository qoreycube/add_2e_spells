import React, { useState } from 'react'

function MetaItem({label, value}){
  return (
    <div className="item">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  )
}

// Comma-separated schools, allowed to wrap after a slash so names like
// "Conjuration/Summoning" fit the narrow meta boxes on phones.
function SchoolList({schools}){
  return schools.map((name, n) => (
    <React.Fragment key={name}>
      {n > 0 && ', '}
      {name.split('/').map((part, i, parts) => (
        <React.Fragment key={i}>{part}{i < parts.length - 1 && <>/<wbr /></>}</React.Fragment>
      ))}
    </React.Fragment>
  ))
}

export default function SpellRow({spell, index}){
  const [open, setOpen] = useState(false)
  // normalize components typo if present
  const components = spell.components || spell.componenets || ''

  return (
    <div className={"row" + (open? ' open':'')}>
      <div className="row-header" onClick={()=>setOpen(o=>!o)}>
        <div className="index">{index}.</div>
        <div className="name">{spell.name}</div>
        <div className="meta">{spell.class} — lvl {spell.lvl}</div>
      </div>
      <div className="row-body">
        <div className="meta-table">
          { spell.spheres && <MetaItem label="Spheres" value={spell.spheres || ''} /> }
          { spell.schoolList && spell.schoolList.length > 0 && <MetaItem label="Schools" value={<SchoolList schools={spell.schoolList} />} /> }
          { spell.range && <MetaItem label="Range" value={spell.range || ''} /> }
          <MetaItem label="Components" value={components} />
          { spell.duration && <MetaItem label="Duration" value={spell.duration || ''} /> }
          { spell.casting && <MetaItem label="Casting" value={spell.casting || ''} /> }
          { spell.aoe && <MetaItem label="AoE" value={spell.aoe || ''} /> }
          { spell.save && <MetaItem label="Save" value={spell.save || ''} /> }  
        </div>
        <div className="desc" dangerouslySetInnerHTML={{__html: (spell.description||'').replace(/\n/g,'<br/>')}} />
      </div>
    </div>
  )
}
