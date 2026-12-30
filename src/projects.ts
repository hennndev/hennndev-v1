import { profile, type Language } from './content'

export const filters = ['all', 'Komerce', 'Linggatech'] as const
export type Filter = (typeof filters)[number]

type Description = { category: string; summary: string; detail: string; approach: string }

export type Project = Record<Language, Description> & {
  slug: string
  company: Exclude<Filter, 'all'>
  name: string
  stack: readonly string[]
  links: readonly { label: 'visit' | 'study' | 'Komerce' | 'Linggatech'; url: string }[]
  demo?: true
}

const komerce = { label: 'Komerce', url: profile.komerce } as const
const linggatech = { label: 'Linggatech', url: profile.linggatech } as const

export const projects = [
  {
    slug: 'komplace',
    name: 'Komplace',
    company: 'Komerce',
    stack: ['Vue 3', 'Pinia', 'Tailwind CSS'],
    links: [{ label: 'visit', url: 'https://komplace.id/' }],
    en: {
      category: 'Omnichannel',
      summary: 'One place to manage listings, stock, orders and messages across marketplaces.',
      detail: 'A seller might list the same bag on Shopee and Tokopedia under different names. Komplace links both listings to one master SKU so the team can track the stock they share.',
      approach: 'I worked on the product editor in Vue. Sellers can see which fields need attention before saving changes to a listing.',
    },
    id: {
      category: 'Omnichannel',
      summary: 'Satu dasbor untuk mengelola produk, stok, pesanan, dan chat dari berbagai marketplace.',
      detail: 'Penjual bisa menawarkan tas yang sama dengan nama berbeda di Shopee dan Tokopedia. Komplace menghubungkan kedua produk ke satu SKU induk agar tim bisa memantau stok yang sama.',
      approach: 'Saya mengerjakan formulir edit produk di Vue. Penjual bisa melihat kolom mana yang perlu diperbaiki sebelum menyimpan perubahan.',
    },
  },
  {
    slug: 'komed',
    name: 'Komed',
    company: 'Komerce',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    links: [komerce],
    en: {
      category: 'Komerce Media',
      summary: 'Sellers turn a product photo into a short promotional video with AI.',
      detail: 'Komerce Media helps a seller try different pitches for the same product. An unboxing shows what arrives in the box, while a review shows what the product is like to use.',
      approach: 'I built the landing page and first-time experience around a concrete example. Sellers follow a product photo through style selection and video generation to the final download.',
    },
    id: {
      category: 'Komerce Media',
      summary: 'Penjual mengubah foto produk menjadi video promosi singkat dengan bantuan AI.',
      detail: 'Dengan Komerce Media, penjual bisa mencoba beberapa cara untuk memperkenalkan produk yang sama. Video unboxing memperlihatkan isi paket, sedangkan ulasan menunjukkan cara memakai produknya.',
      approach: 'Saya membuat halaman pengenalan dan panduan penggunaan pertama. Lewat satu contoh, penjual mengikuti proses dari unggah foto, memilih gaya, hingga mengunduh video yang dihasilkan.',
    },
  },
  {
    slug: 'komstore',
    name: 'Komstore',
    company: 'Komerce',
    stack: ['React', 'TypeScript', 'TanStack Router', 'Tailwind CSS'],
    links: [komerce],
    en: {
      category: 'Komerce Store',
      summary: 'A storefront builder where merchants preview themes and publish their own catalog.',
      detail: 'The idea for Komerce Store began with Shopify. A merchant can browse themes, see what a populated store looks like and choose a design before the first product is ready.',
      approach: 'I worked on storefront themes that share routes and shopping components. Previews use sample products. The live storefront uses the same components with the merchant’s catalog.',
    },
    id: {
      category: 'Komerce Store',
      summary: 'Pembuat toko online untuk mencoba tema dan menerbitkan katalog sendiri.',
      detail: 'Ide awal Komerce Store terinspirasi dari Shopify. Pemilik toko bisa membandingkan beberapa tema dan melihat contoh etalase yang sudah terisi sebelum produk pertama siap dijual.',
      approach: 'Saya mengembangkan tema etalase yang berbagi rute dan komponen belanja. Pratinjau memakai data contoh. Saat toko terbit, komponen yang sama menampilkan katalog milik penjual.',
    },
  },
  {
    slug: 'wms',
    name: 'WMS',
    company: 'Linggatech',
    stack: ['Laravel', 'Livewire', 'Tailwind CSS', 'Accurate Online'],
    links: [linggatech],
    demo: true,
    en: {
      category: 'Warehouse management',
      summary: 'Barcode scans connect stock on the warehouse floor to records in Accurate Online.',
      detail: 'A warehouse team needs to know which shelf holds an item and how it got there. WMS tracks receiving, putaway, picking, packing and dispatch.',
      approach: 'I linked scanned items and warehouse movements to product and document references in Accurate Online. The team can trace a unit on a shelf back to the receipt it came in on.',
    },
    id: {
      category: 'Manajemen gudang',
      summary: 'Pemindaian barcode menghubungkan stok fisik di gudang dengan catatan Accurate Online.',
      detail: 'Petugas gudang perlu tahu di rak mana barang berada dan bagaimana barang sampai ke sana. WMS mencatat penerimaan, penempatan, pengambilan, pengemasan, hingga pengiriman.',
      approach: 'Saya menghubungkan hasil pindai dan pergerakan stok ke referensi produk dan dokumen di Accurate Online. Tim bisa menelusuri barang di rak sampai ke dokumen penerimaannya.',
    },
  },
  {
    slug: 'pos',
    name: '126 POS',
    company: 'Linggatech',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Accurate Online'],
    links: [linggatech],
    demo: true,
    en: {
      category: 'Restaurant POS',
      summary: 'One restaurant order, separate kitchen and bar tickets, and a sales invoice in Accurate Online.',
      detail: 'A table orders fried rice and iced tea. The kitchen only needs the food ticket, the bar needs the drink ticket and the cashier needs one bill for the table.',
      approach: 'I split order items by preparation station while keeping the sale together. The integration records the sales order and invoice in Accurate Online. Recipes determine which ingredients come out of stock.',
    },
    id: {
      category: 'POS restoran',
      summary: 'Satu pesanan, tiket terpisah untuk dapur dan bar, serta faktur penjualan di Accurate Online.',
      detail: 'Satu meja memesan nasi goreng dan es teh. Dapur perlu melihat pesanan makanan, bar perlu melihat minuman, dan kasir perlu menagih keduanya dalam satu struk.',
      approach: 'Saya memisahkan tiket berdasarkan tempat penyiapan. Integrasi mencatat pesanan dan faktur penjualan di Accurate Online, sementara resep menentukan bahan baku yang mengurangi stok.',
    },
  },
  {
    slug: 'approval',
    name: 'ApprovalHub',
    links: [linggatech],
    company: 'Linggatech',
    demo: true,
    stack: ['React', 'TypeScript', 'Laravel', 'PostgreSQL', 'Redis', 'Docker', 'Accurate Online'],
    en: {
      category: 'Purchase approvals',
      summary: 'A review trail from an internal purchase request to an order in Accurate Online.',
      detail: 'A team lead may submit one request and review another. ApprovalHub separates those queues and records who made each decision, at which step and when.',
      approach: 'I connected approved purchases to purchase orders in Accurate Online. The supplier invoice references the same order, so finance can match the bill to what the team approved.',
    },
    id: {
      category: 'Persetujuan pembelian',
      summary: 'Riwayat persetujuan dari pengajuan internal hingga pesanan pembelian di Accurate Online.',
      detail: 'Ketua tim bisa membuat pengajuan sekaligus meninjau pengajuan orang lain. ApprovalHub memisahkan kedua antrean dan mencatat peninjau, tahap, serta waktu setiap keputusan.',
      approach: 'Saya menghubungkan pengajuan yang disetujui ke pesanan pembelian di Accurate Online. Faktur pemasok merujuk ke pesanan yang sama sehingga tim keuangan bisa mencocokkan tagihan dengan pembelian yang disetujui.',
    },
  },
  {
    slug: 'migration',
    name: 'Accurate Migration',
    company: 'Linggatech',
    stack: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'Accurate Online'],
    links: [linggatech],
    demo: true,
    en: {
      category: 'Data migration',
      summary: 'Move transactions between Accurate Online databases and review each result.',
      detail: 'An invoice can reference a customer or item that the destination database does not have yet. Its document number might already be taken. Both problems can interrupt a migration.',
      approach: 'I built a flow for capturing the source data, choosing a destination and monitoring batches. The results show which transactions succeeded and why individual documents need attention.',
    },
    id: {
      category: 'Migrasi data',
      summary: 'Pindahkan transaksi antardatabase Accurate Online dan periksa hasil tiap dokumen.',
      detail: 'Faktur bisa merujuk ke pelanggan atau barang yang belum terdaftar di database tujuan. Nomor dokumennya juga mungkin sudah dipakai. Keduanya bisa menghambat proses migrasi.',
      approach: 'Saya membuat alur untuk mengambil data sumber, memilih tujuan, dan memantau pemrosesan bertahap. Hasil tiap transaksi menunjukkan dokumen yang berhasil dipindahkan dan penyebab kegagalan dokumen lainnya.',
    },
  },
  {
    slug: 'shanza',
    name: 'Shanza Florist',
    company: 'Linggatech',
    stack: ['Laravel', 'Blade', 'Tailwind CSS', 'Cloudinary'],
    links: [
      { label: 'visit', url: 'https://shanza-florist.com/' },
      { label: 'study', url: 'https://linggatech.com/portofolio/shanza-florist-toko-karangan-bunga-papan-jabodetabek' },
    ],
    en: {
      category: 'Florist catalog',
      summary: 'A flower board catalog for Greater Jakarta with orders handled through WhatsApp.',
      detail: 'Someone arranging a flower board for a ceremony usually knows the destination first. Shanza Florist lets customers find a design in their delivery area and discuss the wording with the florist on WhatsApp.',
      approach: 'I built pages around delivery areas so a local search can lead straight to the relevant catalog. The florist can update product photos through Cloudinary and manage listings without editing those pages by hand.',
    },
    id: {
      category: 'Katalog bunga',
      summary: 'Katalog bunga papan Jabodetabek dengan pemesanan melalui WhatsApp.',
      detail: 'Saat memesan bunga papan untuk sebuah acara, pelanggan biasanya sudah tahu alamat tujuannya. Di Shanza Florist, pelanggan bisa memilih desain sesuai area pengiriman lalu mendiskusikan ucapan dengan penjual lewat WhatsApp.',
      approach: 'Saya membuat halaman per wilayah agar pencarian lokal langsung mengarah ke katalog yang sesuai. Penjual bisa memperbarui foto melalui Cloudinary dan mengelola produk tanpa mengedit halaman satu per satu.',
    },
  },
] as const satisfies readonly Project[]

export const labProjects = projects.filter(project => 'demo' in project)
export type DemoId = (typeof labProjects)[number]['slug']
