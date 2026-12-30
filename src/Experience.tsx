import { motion } from 'motion/react'
import { Arrow } from './Icons'
import { profile, text, type Language } from './content'
import { Heading, useStill } from './Scroll'

type Role = {
  name: string
  url?: string
  title?: string
  period: Record<Language, string>
  en: string
  id: string
}

const roles: Role[] = [
  {
    name: 'Linggatech',
    url: profile.linggatech,
    period: { en: 'Owner', id: 'Pemilik' },
    en: 'I own a software studio in Indonesia. I work with business owners on web and mobile apps, from the catalog for Shanza Florist to internal tools for warehouse teams.',
    id: 'Sebagai pemilik Linggatech, saya bekerja langsung dengan pemilik bisnis untuk membangun aplikasi web dan mobile, dari katalog Shanza Florist hingga sistem internal untuk tim gudang.',
  },
  {
    name: 'Komerce',
    url: profile.komerce,
    title: 'Frontend Engineer',
    period: { en: 'Feb 2026 – Present', id: 'Feb 2026 – Sekarang' },
    en: 'I build seller interfaces for Komplace, Komed and Komstore with Vue and React. I work with designers and backend engineers on reusable components, performance and code reviews.',
    id: 'Saya mengembangkan antarmuka penjual untuk Komplace, Komed, dan Komstore dengan Vue dan React. Bersama desainer dan tim backend, saya mengerjakan komponen yang bisa dipakai ulang, optimasi performa, dan tinjauan kode.',
  },
  {
    name: 'Freelance',
    title: 'Software Developer',
    period: { en: 'Aug 2025 – Present', id: 'Agu 2025 – Sekarang' },
    en: 'I connect warehouse and point-of-sale software to Accurate Online. I also build tools that move records from an internal ERP or between two Accurate Online databases.',
    id: 'Saya menghubungkan sistem gudang dan kasir dengan Accurate Online. Saya juga membuat alat untuk memindahkan data dari ERP internal atau antardatabase Accurate Online.',
  },
  {
    name: 'PT Sinergi Insan Andalan',
    title: 'Frontend Engineer',
    period: { en: 'May 2025 – Jan 2026', id: 'Mei 2025 – Jan 2026' },
    en: 'I translated Figma designs into responsive React and Tailwind components. I worked with the backend team to connect those screens to REST APIs and with designers to refine the interactions.',
    id: 'Saya menerjemahkan desain Figma menjadi komponen responsif dengan React dan Tailwind. Saya bekerja sama dengan tim backend untuk menghubungkan layar ke REST API dan dengan desainer untuk menyempurnakan interaksi.',
  },
]

const earlier: Role[] = [
  {
    name: 'Fullstack Bootcamp Co-Mentor',
    period: { en: 'Feb – Sep 2025', id: 'Feb – Sep 2025' },
    en: 'I led live coding sessions and helped students debug their projects.',
    id: 'Saya memandu sesi praktik pemrograman dan membantu peserta menelusuri masalah pada proyek mereka.',
  },
  {
    name: 'MERN Curriculum Designer',
    period: { en: 'Feb – Apr 2025', id: 'Feb – Apr 2025' },
    en: 'I worked with instructors to sequence lessons in MongoDB, Express, React and Node.js.',
    id: 'Saya menyusun urutan materi MongoDB, Express, React, dan Node.js bersama para pengajar.',
  },
  {
    name: 'Web Programmer',
    period: { en: 'Feb – Apr 2025', id: 'Feb – Apr 2025' },
    en: 'I maintained a production web app, adding React features and improving Laravel APIs and database queries.',
    id: 'Saya merawat aplikasi yang sudah beroperasi, menambahkan fitur React, serta mengoptimalkan API Laravel dan kueri database.',
  },
  {
    name: 'Roote Trails',
    title: 'Frontend Developer',
    period: { en: 'Feb – Apr 2025', id: 'Feb – Apr 2025' },
    en: 'I built responsive React and Tailwind interfaces from Figma designs and resolved UI issues with the team.',
    id: 'Saya membuat antarmuka responsif dari desain Figma dengan React dan Tailwind serta memperbaiki masalah tampilan bersama tim.',
  },
  {
    name: 'PT Winnicode Garuda Indonesia',
    title: 'Fullstack Developer',
    period: { en: 'Feb 2025 – Present', id: 'Feb 2025 – Sekarang' },
    en: 'I mapped user needs, wrote functional specifications and planned development with React and NestJS.',
    id: 'Saya memetakan kebutuhan pengguna, menyusun spesifikasi fungsional, dan merencanakan pengembangan dengan React dan NestJS.',
  },
  {
    name: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi',
    title: 'Infrastructure Administrator (Blockchain)',
    period: { en: 'Sep – Dec 2024', id: 'Sep – Des 2024' },
    en: 'I provisioned Ubuntu servers with Proxmox and Harvester and automated deployments to Docker Swarm with GitLab CI/CD.',
    id: 'Saya menyiapkan server Ubuntu dengan Proxmox dan Harvester serta mengotomatiskan deployment ke Docker Swarm melalui GitLab CI/CD.',
  },
  {
    name: 'Luarsekolah',
    title: 'Web Developer',
    period: { en: 'Aug – Nov 2024', id: 'Agu – Nov 2024' },
    en: 'I worked with semantic HTML, PHP and MySQL and built animated React interfaces in a team.',
    id: 'Saya menggunakan HTML semantik, PHP, dan MySQL serta membuat antarmuka React dengan animasi bersama tim.',
  },
  {
    name: 'BTPN Syariah × Rakamin Academy',
    title: 'Fullstack Developer · Virtual Internship',
    period: { en: 'Jun – Jul 2024', id: 'Jun – Jul 2024' },
    en: 'I built a REST API with Go, Gin and MySQL and documented the endpoints in Swagger.',
    id: 'Saya membuat REST API dengan Go, Gin, dan MySQL serta mendokumentasikan endpoint dengan Swagger.',
  },
]

type Props = { lang: Language }

function Entry({ role, lang, index }: Props & { role: Role; index: number }) {
  const still = useStill()
  return (
    <motion.div className="role"
      initial={still ? false : { x: index % 2 ? 45 : -45, opacity: .35 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ amount: .1, once: true }}
      transition={{ duration: .7, ease: [.17, .84, .22, 1] }}>
      <span className="mono">{role.period[lang]}</span>
      <div>
        <h3>{role.url
          ? <a href={role.url} target="_blank" rel="noreferrer">{role.name} <Arrow /></a>
          : role.name}</h3>
        {role.title && <span>{role.title}</span>}
      </div>
      <p>{role[lang]}</p>
    </motion.div>
  )
}

export default function Experience({ lang }: Props) {
  return (
    <section id="experience" className="wrap section experience" aria-labelledby="experience-title">
      <div className="section-head">
        <Heading id="experience-title">{text[lang].experience}</Heading>
        <a className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">
          {lang === 'en' ? 'View LinkedIn profile' : 'Lihat profil LinkedIn'} <Arrow />
        </a>
      </div>
      {roles.map((role, index) => <Entry key={role.name} role={role} lang={lang} index={index} />)}
      <details className="early">
        <summary>{lang === 'en' ? 'Internships & mentoring' : 'Magang & mentoring'} ({earlier.length})</summary>
        {earlier.map((role, index) => <Entry key={role.name} role={role} lang={lang} index={index} />)}
      </details>
    </section>
  )
}
