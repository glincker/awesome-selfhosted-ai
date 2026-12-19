// Generate the translated README files from data/projects.json, data/health.json
// and the locale files in data/i18n/*.json. Runs after the weekly refresh so the
// translations stay in step with the English list. Missing translations fall
// back to the English text instead of failing the job.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'

const ACTIVE_DAYS = Number(process.env.ACTIVE_DAYS ?? 90)
const SLOW_DAYS = Number(process.env.SLOW_DAYS ?? 365)
const MIN_STARS = Number(process.env.MIN_STARS ?? 500)
const RISING_MAX_AGE_DAYS = Number(process.env.RISING_MAX_AGE_DAYS ?? 365)

const projects = JSON.parse(readFileSync('data/projects.json', 'utf8'))
const health = JSON.parse(readFileSync('data/health.json', 'utf8'))

const fmt = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n ?? 0))
// GitHub keeps hyphens when it builds heading anchors: "Source-Available" is #source-available.
const slug = (c) => c.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replace(/ /g, '-')
const sentence = (t) => {
  const c = t.charAt(0).toUpperCase() + t.slice(1)
  return /[.!?]$/.test(c) ? c : `${c}.`
}
const h = (repo) => health[repo] ?? { status: 'unknown', stars: 0 }

const healthy = projects.filter((p) => ['active', 'slow', 'unknown'].includes(h(p.repo).status))
const ageDays = (p) => (Date.now() - new Date(h(p.repo).created ?? Date.now()).getTime()) / 86400000
const stillRising = (p) => p.rising && (h(p.repo).stars ?? 0) < MIN_STARS
const retired = healthy.filter((p) => stillRising(p) && ageDays(p) > RISING_MAX_AGE_DAYS)
const alive = healthy.filter((p) => !retired.includes(p))
const dead = projects.filter((p) => !healthy.includes(p))
const rising = alive.filter(stillRising)
const open = alive.filter((p) => p.tier !== 'source-available' && !rising.includes(p))
const sourceAvail = alive.filter((p) => p.tier === 'source-available' && !rising.includes(p))
const totalStars = alive.reduce((n, p) => n + (h(p.repo).stars ?? 0), 0)
const activeCount = alive.filter((p) => h(p.repo).status === 'active').length
const today = new Date().toISOString().slice(0, 10)
const byName = (a, b) => a.name.localeCompare(b.name)

for (const file of readdirSync('data/i18n').filter((f) => f.endsWith('.json') && !f.includes('.mt.'))) {
  const loc = JSON.parse(readFileSync(`data/i18n/${file}`, 'utf8'))
  if (!loc.code || !loc.file) throw new Error(`${file}: code and file are required`)

  const tr = (map, key, fallback) => map?.[key] ?? fallback
  const category = (c) => tr(loc.categories, c, c)
  const description = (p) => sentence(tr(loc.descriptions, p.repo, p.description))
  const licenseNote = (p) => tr(loc.licenseNotes, p.license_note, p.license_note)
  const item = (p) =>
    `- [${p.name}](https://github.com/${p.repo}) - ${description(p)}${p.tier === 'source-available' ? ` (${licenseNote(p)})` : ''}`
  const cats = [...new Set(open.map((p) => p.category))].sort()
  const count = (c) => open.filter((p) => p.category === c).length

  const other = loc.other ?? { label: 'English', file: 'README.md' }
  const links = `[${other.label}](${other.file}) | **${loc.language}**`
  const fill = (t) =>
    t
      .replaceAll('{count}', String(alive.length))
      .replaceAll('{projects}', String(alive.length))
      .replaceAll('{active}', String(activeCount))
      .replaceAll('{activeDays}', String(ACTIVE_DAYS))
      .replaceAll('{stars}', fmt(totalStars))
      .replaceAll('{unmaintained}', String(dead.length + retired.length))
      .replaceAll('{minStars}', String(MIN_STARS))
      .replaceAll('{date}', today)
      .replaceAll('{liveLink}', `[${loc.live}](${loc.liveFile})`)
      .replaceAll('{unmaintainedLink}', `[${loc.unmaintained}](${loc.unmaintainedFile})`)

  let out = `# ${loc.title} [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

${links}

> ${loc.tagline}

${fill(loc.intro)}

${fill(loc.stats)}

${fill(loc.seenLine)}

${loc.translationNote}

## ${loc.contents}

${cats.map((c) => `- [${category(c)}](#${slug(category(c))}) (${count(c)})`).join('\n')}${rising.length ? `\n- [${loc.rising}](#${slug(loc.rising)}) (${rising.length})` : ''}${sourceAvail.length ? `\n- [${loc.sourceAvailable}](#${slug(loc.sourceAvailable)}) (${sourceAvail.length})` : ''}

`
  for (const c of cats) {
    out += `## ${category(c)}\n\n${open.filter((p) => p.category === c).sort(byName).map(item).join('\n')}\n\n`
  }
  if (rising.length) {
    out += `## ${loc.rising}\n\n${fill(loc.risingNote)}\n\n${rising.sort(byName).map((p) => `${item(p)} (${category(p.category)})`).join('\n')}\n\n`
  }
  if (sourceAvail.length) {
    out += `## ${loc.sourceAvailable}\n\n${fill(loc.sourceAvailableNote)}\n\n${sourceAvail.sort(byName).map(item).join('\n')}\n\n`
  }
  out += `## ${loc.contributing}\n\n${fill(loc.contributingNote)}\n`
  writeFileSync(loc.file, out)

  const missing = projects.filter((p) => !loc.descriptions?.[p.repo]).length
  console.log(`${loc.file}: ${projects.length - missing}/${projects.length} descriptions translated${missing ? `, ${missing} falling back to English` : ''}`)
}
