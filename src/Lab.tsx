import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Heading, useStill } from './Scroll'
import { Arrow } from './Icons'
import { text, type Language } from './content'
import { labProjects, type DemoId } from './projects'
import './lab.css'

type DemoProps = { lang: Language }
const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

function Warehouse({ lang }: DemoProps) {
  const en = lang === 'en'
  const [scanned, setScanned] = useState(0)
  const complete = scanned === 3
  return (
    <>
      <h3>{en ? 'From delivery to shelf' : 'Dari truk ke rak gudang'}</h3>
      <p>{en ? 'Three boxes of coffee arrived for order PO-042. Scan each one into bin A-04 to check the delivery against the receipt.' : 'Tiga kotak kopi tiba untuk pesanan PO-042. Pindai tiap kotak ke rak A-04 untuk mencocokkan stok fisik dengan dokumen penerimaan.'}</p>
      <div className="claim" aria-live="polite">
        <div className="mono">GR-042 / {en ? 'Bin' : 'Rak'} A-04</div>
        <strong>{en ? 'Arabica coffee' : 'Kopi arabika'} <span>{scanned} / 3</span></strong>
        <div className="scan-meter" aria-hidden="true">
          {[1, 2, 3].map(i => <span key={i} className={scanned >= i ? 'scanned' : ''} />)}
        </div>
        {complete && <small>{en ? 'Count matches the sample Accurate Online receipt.' : 'Jumlah sesuai dengan contoh dokumen penerimaan Accurate Online.'}</small>}
      </div>
      <button className="pill primary" onClick={() => setScanned(complete ? 0 : scanned + 1)}>
        {complete ? (en ? 'Reset example' : 'Ulangi contoh') : (en ? 'Scan a box' : 'Pindai kotak')} <Arrow direction="right" />
      </button>
    </>
  )
}

const menu = [
  { en: 'Fried rice', id: 'Nasi goreng', station: { en: 'Kitchen', id: 'Dapur' }, price: 28000 },
  { en: 'Iced tea', id: 'Es teh', station: { en: 'Bar', id: 'Bar' }, price: 8000 },
]

function Checkout({ lang }: DemoProps) {
  const en = lang === 'en'
  const [quantities, setQuantities] = useState([1, 1])
  const [paid, setPaid] = useState(false)
  const total = menu.reduce((sum, item, i) => sum + item.price * quantities[i], 0)

  function adjust(index: number, step: number) {
    setQuantities(quantities.map((qty, i) => i === index ? qty + step : qty))
  }

  return (
    <>
      <h3>{en ? 'Two tickets, one bill' : 'Dua tiket, satu tagihan'}</h3>
      <p>{en ? 'The kitchen and bar prepare their own items for table 07. Adjust the order and close the bill to preview a sales invoice.' : 'Dapur dan bar menyiapkan pesanan meja 07 secara terpisah. Ubah jumlah pesanan lalu proses pembayaran untuk melihat contoh faktur.'}</p>
      {menu.map((item, i) => paid && !quantities[i] ? null : (
        <div key={item.en} className="demo-row">
          <div>
            <div className="mono">{item.station[lang]}</div>
            <strong>{item[lang]}</strong> × {quantities[i]}
          </div>
          {paid ? rupiah.format(quantities[i] * item.price) : (
            <div className="qty">
              <button aria-label={`${en ? 'Remove' : 'Kurangi'} ${item[lang]}`} disabled={quantities[i] === 0} onClick={() => adjust(i, -1)}>−</button>
              <button aria-label={`${en ? 'Add' : 'Tambah'} ${item[lang]}`} disabled={quantities[i] === 9} onClick={() => adjust(i, 1)}>+</button>
            </div>
          )}
        </div>
      ))}
      <div className="demo-row total" aria-live="polite">
        <strong>{paid ? (en ? 'Paid' : 'Lunas') : 'Total'}</strong>
        <output>{rupiah.format(total)}</output>
      </div>
      <div className="invoice" role="status">
        {paid && (en ? 'Sample Accurate Online invoice · INV-007' : 'Contoh faktur Accurate Online · INV-007')}
      </div>
      <button className="pill primary" disabled={!total} onClick={() => {
        if (paid) setQuantities([1, 1])
        setPaid(!paid)
      }}>
        {paid ? (en ? 'New order' : 'Pesanan baru') : (en ? 'Close bill' : 'Proses pembayaran')} <Arrow direction="right" />
      </button>
    </>
  )
}

function Approval({ lang }: DemoProps) {
  const en = lang === 'en'
  const [approvedAt, setApprovedAt] = useState<Date | null>(null)
  const [matched, setMatched] = useState(false)

  function advance() {
    if (!approvedAt) setApprovedAt(new Date())
    else if (!matched) setMatched(true)
    else {
      setApprovedAt(null)
      setMatched(false)
    }
  }

  return (
    <>
      <h3>{en ? 'From request to invoice' : 'Dari pengajuan ke faktur'}</h3>
      <p>{en ? 'A café needs three boxes of coffee. Approve the purchase, then match the supplier’s invoice to the sample order in Accurate Online.' : 'Sebuah kafe membutuhkan tiga kotak kopi. Setujui pembelian, lalu cocokkan faktur pemasok dengan contoh pesanan di Accurate Online.'}</p>
      <div className="claim" aria-live="polite">
        <div className="mono">PR-042 {approvedAt && '→ PO-042'} {matched && '→ INV-042'}</div>
        <strong>{en ? 'Arabica coffee' : 'Kopi arabika'} × 3 <span>{rupiah.format(450000)}</span></strong>
        {approvedAt && <small>{en ? 'Approved by you' : 'Disetujui oleh Anda'} · {approvedAt.toLocaleTimeString('en-GB')}</small>}
        {matched && <small>{en ? 'Invoice matches order PO-042.' : 'Faktur sesuai dengan pesanan PO-042.'}</small>}
      </div>
      <button className="pill primary" onClick={advance}>
        {!approvedAt ? (en ? 'Approve purchase' : 'Setujui pembelian')
          : matched ? (en ? 'Reset example' : 'Ulangi contoh') : (en ? 'Match invoice' : 'Cocokkan faktur')}
        <Arrow direction="right" />
      </button>
    </>
  )
}

const invoices = ['INV-018', 'INV-019', 'INV-020']

function Migration({ lang }: DemoProps) {
  const en = lang === 'en'
  const [stage, setStage] = useState<'ready' | 'review' | 'done'>('ready')
  const ready = stage === 'ready'
  const review = stage === 'review'
  const action = ready ? (en ? 'Run simulation' : 'Mulai simulasi')
    : review ? (en ? 'Renumber & retry' : 'Ganti nomor & coba lagi') : (en ? 'Reset example' : 'Ulangi contoh')
  return (
    <>
      <h3>{en ? 'One number, two invoices' : 'Dua faktur, satu nomor'}</h3>
      <p>{en ? 'Move three invoices to a new database. One document number is already in use.' : 'Pindahkan tiga faktur ke database baru. Salah satu nomor dokumen sudah terpakai di tujuan.'}</p>
      <div className="transfer" aria-live="polite">
        {invoices.map((number, i) => (
          <div className="demo-row" key={number}>
            <span className="mono">{i === 1 && stage === 'done' ? 'INV-019 → INV-021' : number}</span>
            {ready ? (en ? 'Pending' : 'Menunggu') : review && i === 1
              ? <strong className="conflict">{en ? 'Duplicate' : 'Duplikat'}</strong>
              : <strong>{en ? 'Moved' : 'Berhasil'}</strong>}
          </div>
        ))}
        <div className="demo-row">
          <span>{en ? 'Migrated' : 'Dipindahkan'}</span>
          <strong>{ready ? 0 : review ? 2 : 3} / 3</strong>
        </div>
      </div>
      <button className="pill primary" onClick={() => setStage(ready ? 'review' : review ? 'done' : 'ready')}>
        {action} <Arrow direction="right" />
      </button>
    </>
  )
}

const demos = { wms: Warehouse, pos: Checkout, approval: Approval, migration: Migration }

export default function Lab({ lang, selected, onSelect }: DemoProps & { selected: DemoId; onSelect: (demo: DemoId) => void }) {
  const t = text[lang]
  const index = labProjects.findIndex(item => item.slug === selected)
  const project = labProjects[index]
  const Demo = demos[selected]
  const receipt = useRef<HTMLDivElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: receipt, offset: ['start end', 'center center'], trackContentSize: true })
  const rotate = useTransform(scrollYProgress, [0, 1], [10, 0])
  const y = useTransform(scrollYProgress, [0, 1], [110, 0])
  const clipPath = useTransform(scrollYProgress, [0, .84], ['inset(0% 0% 74% 0%)', 'inset(0% 0% 0% 0%)'])

  return (
    <section id="lab" className="lab" aria-labelledby="lab-title">
      <div className="wrap lab-layout">
        <div className="lab-index">
          <Heading id="lab-title">{t.playground}</Heading>
          <p>{t.explore}</p>
          <div className="experiments">
            {labProjects.map((item, i) => (
              <button key={item.slug} aria-label={`${lang === 'en' ? 'Try' : 'Coba'} ${item.name}`} aria-pressed={selected === item.slug} aria-controls="experiment" onClick={() => onSelect(item.slug)}>
                <span className="mono" aria-hidden="true">0{i + 1}</span> {item.name} <Arrow direction="right" />
              </button>
            ))}
          </div>
        </div>
        <div ref={receipt} id="experiment">
          <motion.div className="experiment" key={selected} style={still ? undefined : { y, rotate, clipPath }}
            initial={still ? false : { opacity: .55, scale: .96 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="lab-label mono" aria-live="polite">{project.name} / 0{index + 1}</div>
            <Demo lang={lang} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
