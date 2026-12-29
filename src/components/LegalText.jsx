import { businessDetails } from '../data/businessDetails.js'

// Renders the small Markdown subset used in src/content/legal:
// "## heading", "- bullet", "| table | row |" (first row is the header),
// **bold**, [link](/path/) and the {{businessDetails}} table.

export const headingId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const getHeadings = (source) =>
  source.split('\n').filter((line) => line.startsWith('## ')).map((line) => line.slice(3).trim())

function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return link ? <a key={i} href={link[2]}>{link[1]}</a> : part
  })
}

function Table({ head, rows }) {
  return (
    <div className="legal-table" tabIndex="0" role="region" aria-label={`${head[0]} table`}>
      <table>
        <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  )
}

function Block({ source }) {
  const lines = source.split('\n')
  if (source.startsWith('## ')) {
    const text = source.slice(3).trim()
    return <h2 id={headingId(text)}>{text}</h2>
  }
  if (source.startsWith('- ')) {
    return <ul>{lines.map((line, i) => <li key={i}>{inline(line.slice(2))}</li>)}</ul>
  }
  if (source.startsWith('|')) {
    const [head, ...rows] = lines.map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()))
    return <Table head={head} rows={rows} />
  }
  if (source === '{{businessDetails}}') {
    const rows = businessDetails
      .filter((row) => row.value)
      .map((row) => [row.label, row.href ? <a href={row.href}>{row.value}</a> : row.value])
    return <Table head={['Detail', 'Information']} rows={rows} />
  }
  return <p>{inline(source)}</p>
}

export default function LegalText({ source }) {
  return source.trim().split(/\n{2,}/).map((block, i) => <Block key={i} source={block} />)
}
