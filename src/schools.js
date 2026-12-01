// The `schools` field in the source data is messy: stray parentheses, trailing
// spaces, "Reversible" suffixes, typos and mixed names for the same school
// ("Evocation" vs "Invocation/Evocation"). These helpers turn it into a clean
// list of school names so spells can be filtered by school.

// The eight schools of the Player's Handbook.
export const CORE_SCHOOLS = [
  'Abjuration',
  'Alteration',
  'Conjuration/Summoning',
  'Divination',
  'Enchantment/Charm',
  'Illusion/Phantasm',
  'Invocation/Evocation',
  'Necromancy',
]

const ALIASES = {
  abjuration: 'Abjuration',
  alteration: 'Alteration',
  conjuration: 'Conjuration/Summoning',
  summoning: 'Conjuration/Summoning',
  divination: 'Divination',
  enchantment: 'Enchantment/Charm',
  charm: 'Enchantment/Charm',
  illusion: 'Illusion/Phantasm',
  phantasm: 'Illusion/Phantasm',
  invocation: 'Invocation/Evocation',
  evocation: 'Invocation/Evocation',
  necromancy: 'Necromancy',
  necrmancy: 'Necromancy',
  necromantic: 'Necromancy',
  'all schools': 'All Schools',
  'various schools': 'All Schools',
  'all elemental': ['Elemental Air', 'Elemental Earth', 'Elemental Fire', 'Elemental Water'],
}

// Words that are not schools.
const IGNORE = new Set(['reversible'])

function titleCase(s){
  return s.replace(/\b[a-z]/g, c => c.toUpperCase())
}

// "(Conjuration/Summoning, Elemental Water) Reversible  "
//   -> ['Conjuration/Summoning', 'Elemental Water']
export function parseSchools(raw){
  if(!raw) return []
  const tokens = String(raw).toLowerCase()
    .match(/all\s+elemental|elemental\s+[a-z]+|all\s+schools|various\s+schools|[a-z]+/g) || []
  const out = []
  for(const token of tokens){
    const key = token.replace(/\s+/g, ' ')
    if(IGNORE.has(key)) continue
    for(const name of [].concat(ALIASES[key] || titleCase(key))){
      if(!out.includes(name)) out.push(name)
    }
  }
  return out
}
