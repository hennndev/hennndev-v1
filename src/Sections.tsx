import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from 'motion/react'
import { Heading, useStill } from './Scroll'
import { Arrow, Spark } from './Icons'
import { text, type Language } from './content'
import { labProjects, projects, type DemoId } from './projects'
import './sections.css'

type Props = { lang: Language }

function LedgerGlobe({ progress }: { progress: MotionValue<number> }) {
  const still = useStill()
  const rotate = useTransform(progress, [0, 1], [-45, 155])
  const spin = useTransform(progress, [0, 1], [-10, 75])
  return (
    <svg className="ledger-globe" viewBox="0 0 600 500" aria-hidden="true" fill="none" stroke="currentColor">
      <path d="M20 60h35M37.5 42v36M545 440h35M562.5 422v36M20 440h35M37.5 422v36M545 60h35M562.5 42v36" />
      <g transform="rotate(-24 300 250)">
        <ellipse cx="300" cy="250" rx="303" ry="96" strokeDasharray="5 6" />
        <ellipse cx="300" cy="250" rx="293" ry="80" />
        <circle cx="593" cy="250" r="6" fill="currentColor" />
      </g>
      <motion.g className="globe-grid" style={still ? undefined : { rotate }}>
        <g transform="translate(300 250) rotate(17)">
          <circle r="158" fill="var(--orange)" strokeWidth="2" />
          <circle r="158" fill="url(#grain)" style={{ mixBlendMode: 'multiply' }} opacity=".35" />
          {Array.from({ length: 17 }, (_, i) => {
            const angle = (i - 8) * Math.PI / 18
            const x = 158 * Math.sin(angle)
            const halfWidth = 158 * Math.cos(angle)
            return (
              <g key={i}>
                <path d={`M0 -158 A${Math.abs(x)} 158 0 0 ${x < 0 ? 0 : 1} 0 158`} />
                <path d={`M${-halfWidth} ${x} Q0 ${x + halfWidth * 0.21} ${halfWidth} ${x}`} />
              </g>
            )
          })}
        </g>
      </motion.g>
      <g transform="rotate(-24 300 250)">
        <path d="M7 250a293 80 0 0 0 586 0" strokeWidth="2.5" />
        <path d="M-3 250a303 96 0 0 0 606 0" strokeDasharray="5 6" />
        <circle cx="100" cy="308.46" r="6" fill="currentColor" />
      </g>
      <motion.g style={still ? undefined : { rotate: spin }} className="ledger-satellites" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" fill="var(--paper)">
        <g transform="translate(452 55) rotate(12)">
          <path d="M0 0H51L67 16V88H0Z" />
          <path d="M51 0v16h16M13 41h40M13 52h26M13 64h40M13 75h33" fill="none" />
          <path d="m12 21 7 6L34 11" strokeWidth="4" fill="none" />
        </g>
        <g transform="translate(54 291) rotate(-12)">
          <path d="M0 0 42-20 86-2 86 49 44 72 0 53Z" />
          <path d="M0 0 44 18 86-2M44 18v54M22-10 66 8v19" fill="none" />
          <path d="m10 33 18 7v8l-18-7z" fill="currentColor" />
        </g>
        <g transform="translate(463 326) rotate(19)">
          <path d="M0 0H66V88L55 80 44 88 33 80 22 88 11 80 0 88Z" />
          <path d="M13 16h40M13 28h18m14 0h8M13 39h18m14 0h8M13 50h40M34 63h19" />
        </g>
      </motion.g>
      <g stroke="none">
        <Spark x={143} y={108} size={32} />
        <Spark x={165} y={88} size={13} />
        <Spark x={388} y={417} size={29} />
      </g>
    </svg>
  )
}

const records: Record<DemoId, Record<Language, string>> = {
  migration: {
    en: 'Resolve a duplicate invoice number during a database transfer.',
    id: 'Atasi nomor faktur ganda saat berpindah database.',
  },
  wms: {
    en: 'Check the boxes on a shelf against a goods receipt.',
    id: 'Cocokkan kotak di rak dengan dokumen penerimaan barang.',
  },
  approval: {
    en: 'Trace a supplier invoice back to the approved order.',
    id: 'Telusuri faktur pemasok hingga ke pesanan yang disetujui.',
  },
  pos: {
    en: 'Combine kitchen and bar tickets into one sales invoice.',
    id: 'Gabungkan tiket dapur dan bar ke satu faktur penjualan.',
  },
}

type Chapter = { progress: MotionValue<number>; index: number }

function OrbitObject({ progress, index, slug }: Chapter & { slug: DemoId }) {
  const frame = useTransform(progress, t => t * labProjects.length - index - .5)
  const opacity = useTransform(frame, [-.58, -.36, .36, .58], [0, 1, 1, 0])
  const scale = useTransform(frame, [-.65, -.24, .24, .65], [.44, .97, 1, .44])
  const rotate = useTransform(frame, [-.65, .65], [-28, 28])
  const y = useTransform(frame, [-.65, -.22, .22, .65], ['62%', '4%', '-4%', '-62%'])
  return (
    <motion.div className={`orbiter ${slug}`} style={{ opacity, scale, rotate, y }}>
      <div className="object" />
    </motion.div>
  )
}

function RouteMarker({ progress, index }: Chapter) {
  const scaleX = useTransform(progress, [index / labProjects.length, (index + 1) / labProjects.length], [0, 1])
  return <motion.i className="route-progress" aria-hidden="true" style={{ scaleX }} />
}

export function Integrations({ lang, onDemo }: Props & { onDemo: (demo: DemoId) => void }) {
  const t = text[lang]
  const still = useStill()
  const target = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'], trackContentSize: true })
  const progress = useTransform(scrollYProgress, [.25, .72], [0, 1])
  const scale = useTransform(scrollYProgress, [0, .28, .69, 1], [.38, 1, 1, 1.27])
  const stops = [.1, .37, .62, .9]
  const sky = useTransform(progress, stops, ['#c7d8e5', '#d7cfeb', '#f4d5b5', '#c0dcd9'])
  const skyDark = useTransform(progress, stops, ['#1c2935', '#2a2439', '#37291f', '#182f2f'])
  return (
    <motion.section ref={target} id="systems" className="systems" aria-labelledby="systems-title"
      style={still ? undefined : { '--sky': sky, '--sky-dark': skyDark } as MotionStyle}>
      <div className="wrap systems-layout">
        <motion.div className="ledger-art" aria-hidden="true" style={still ? undefined : { scale }}>
          <LedgerGlobe progress={scrollYProgress} />
          {!still && labProjects.map((item, index) => (
            <OrbitObject key={item.slug} slug={item.slug} index={index} progress={progress} />
          ))}
        </motion.div>
        <div className="systems-copy">
          <div className="mono">{t.systems} / Linggatech</div>
          <h2 id="systems-title">Accurate Online<span className="period" aria-hidden="true" /></h2>
          <p>{lang === 'en'
            ? 'Four ways I connect day-to-day operations to accounting. Choose one to try it.'
            : 'Empat cara saya menghubungkan pekerjaan harian dengan pembukuan. Pilih satu untuk mencobanya.'}</p>
          {labProjects.map((item, index) => (
            <a key={item.slug} className="route" href="#lab" onClick={() => onDemo(item.slug)}>
              <span>
                <strong>{item.name}</strong>
                {records[item.slug][lang]}
              </span>
              <Arrow direction="down" />
              {!still && <RouteMarker index={index} progress={progress} />}
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

const tools = [
  {
    names: 'React · Vue 3 · TypeScript · Tailwind CSS',
    en: { title: 'Interfaces', example: 'In Komstore, theme previews and live stores share the same shopping components. A merchant can try a design with sample products and see how their own catalog will look.' },
    id: { title: 'Antarmuka', example: 'Di Komstore, pratinjau tema dan toko yang sudah terbit memakai komponen belanja yang sama. Penjual bisa mencoba desain dengan produk contoh sebelum mengisi katalog sendiri.' },
  },
  {
    names: 'Laravel · Livewire · Blade',
    en: { title: 'Backend', example: 'In WMS, scanning a barcode updates the receiving screen. The warehouse operator can check the quantity without leaving the current document.' },
    id: { title: 'Backend', example: 'Di WMS, hasil pindai barcode langsung memperbarui layar penerimaan. Petugas gudang bisa memeriksa jumlah barang tanpa meninggalkan dokumen yang sedang dibuka.' },
  },
  {
    names: 'PostgreSQL · Redis · Docker',
    en: { title: 'Data & infrastructure', example: 'An approval in ApprovalHub has a history behind it. Keeping each decision with its reviewer and time lets a team reconstruct how a request reached its current state.' },
    id: { title: 'Data & infrastruktur', example: 'Setiap keputusan di ApprovalHub menyimpan identitas peninjau dan waktu. Tim bisa menelusuri tahap yang sudah dilalui sebuah pengajuan sampai statusnya saat ini.' },
  },
  {
    names: 'Accurate Online · Cloudinary',
    en: { title: 'External services', example: 'For Shanza Florist, Cloudinary handles the catalog images. In 126 POS, a completed sale becomes an invoice that the finance team can find in Accurate Online.' },
    id: { title: 'Layanan eksternal', example: 'Di Shanza Florist, Cloudinary mengelola foto katalog. Di 126 POS, transaksi yang selesai menjadi faktur yang bisa ditemukan tim keuangan di Accurate Online.' },
  },
]

export function Toolkit({ lang }: Props) {
  return (
    <section id="toolkit" className="wrap section toolkit" aria-labelledby="tools-title">
      <div>
        <Heading id="tools-title">{text[lang].toolkit}</Heading>
        <div className="terminal-art" aria-hidden="true">
          <svg viewBox="0 0 480 330">
            <g transform="rotate(-12 232 165)">
              {Array.from({ length: 12 }, (_, index) => (
                <rect key={index} x={37 + 9 * index} y={40 + 4 * index} width="283" height="192" rx="18" fill="none" stroke="currentColor" />
              ))}
            </g>
            <circle cx="325" cy="113" r="99" fill="var(--orange)" />
            <circle cx="325" cy="113" r="99" fill="url(#grain)" opacity=".32" />
            <Spark x={89} y={58} size={36} />
            <Spark x={111} y={37} size={14} />
            <Spark x={414} y={239} size={25} />
          </svg>
          <div className="terminal" />
        </div>
      </div>
      <div className="tool-list">
        {tools.map((tool, i) => (
          <details name="tool" key={tool.names} open={i === 0}>
            <summary>
              <span>{tool[lang].title}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.6">
                <path d="M2 12h20" />
                <path d="M12 2v20" />
              </svg>
              <small>{tool.names}</small>
            </summary>
            <p>{tool[lang].example}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

const process = {
  en: [
    { title: 'Start with the order', body: 'For Shanza Florist, the first question is where the flowers need to go. A customer may know the venue long before they’ve picked a design.' },
    { title: 'Follow the customer', body: 'I built the catalog around delivery areas. A visitor can find a flower board for their destination, then switch to WhatsApp to agree on the wording.' },
    { title: 'Hand it over', body: 'The florist can update photos and listings independently. At Linggatech, we also hand over the source code and documentation so clients can keep developing the site.' },
  ],
  id: [
    { title: 'Mulai dari pesanan', body: 'Di Shanza Florist, pertanyaan pertamanya adalah ke mana bunga akan dikirim. Pelanggan biasanya sudah tahu lokasi acara sebelum memilih desain.' },
    { title: 'Ikuti langkah pembeli', body: 'Saya menyusun katalog berdasarkan wilayah pengiriman. Pembeli bisa memilih bunga papan untuk daerah tujuan lalu membahas teks ucapan lewat WhatsApp.' },
    { title: 'Serahkan ke klien', body: 'Toko bisa memperbarui foto dan produk sendiri. Di Linggatech, kami juga menyerahkan kode sumber dan dokumentasi agar klien bisa melanjutkan pengembangan situs.' },
  ],
}

const caseStudy = projects.find(item => item.slug === 'shanza')?.links.find(link => link.label === 'study')

export function Process({ lang }: Props) {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="mono">Linggatech / Shanza Florist</div>
        <div className="section-head">
          <Heading id="process-title">{lang === 'en' ? 'How I work' : 'Cara saya bekerja'}</Heading>
          {caseStudy && <a className="inline-link" href={caseStudy.url} target="_blank" rel="noreferrer">
            {lang === 'en' ? 'Read the case study' : 'Baca studi kasus'} <Arrow />
          </a>}
        </div>
        <svg className="flight" viewBox="0 0 1200 154" fill="none" aria-hidden="true">
          <defs>
            <path id="delivery" d="M15 120C155 9 280 15 442 120C570 22 740 21 869 120Q995 188 1175 22" />
          </defs>
          <use href="#delivery" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 6" />
          <g className="flight-marker" fill="var(--orange)" stroke="var(--ink)" strokeWidth="2.1" strokeLinejoin="round">
            <path d="M-32-22 36 0-32 22-19 0Z" />
            <path d="M-32 22-19 0 36 0-23 7Z" fill="var(--paper)" />
            <path d="M36 0-19 0-32-22Z" fill="var(--paper)" />
          </g>
          <Spark x={326} y={23} size={24} />
          <Spark x={342} y={11} size={10} />
          <Spark x={644} y={51} size={18} />
          <Spark x={989} y={69} size={30} />
        </svg>
        <ol className="steps">
          {process[lang].map((step, i) => (
            <li key={i}>
              <span aria-hidden="true" className="mono">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
