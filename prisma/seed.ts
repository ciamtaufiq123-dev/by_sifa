import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { PrismaClient, ProductCategory } from '@prisma/client';

/**
 * Memuat variabel dari file .env ke process.env jika belum tersedia di terminal.
 * Diperlukan agar perintah `npx tsx prisma/seed.ts` tetap bisa membaca DATABASE_URL
 * secara mandiri tanpa memasang paket tambahan seperti dotenv.
 */
function loadEnvIfNeeded(): void {
  if (process.env.DATABASE_URL) {
    return;
  }

  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (!existsSync(envPath)) {
      return;
    }

    const content = readFileSync(envPath, 'utf8');
    const lines = content.split(/\r?\n/);

    for (const rawLine of lines) {
      const line = rawLine.trim();

      // Lewati baris kosong atau komentar
      if (!line || line.startsWith('#')) {
        continue;
      }

      const separatorIndex = line.indexOf('=');
      if (separatorIndex === -1) {
        continue;
      }

      const key = line.slice(0, separatorIndex).trim();
      let value = line.slice(separatorIndex + 1).trim();

      // Hapus tanda kutip pembungkus ("..." atau '...') jika ada
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      // Jangan menimpa variabel lingkungan yang sudah diset dari terminal
      if (key && !(key in process.env)) {
        process.env[key] = value;
      }
    }
  } catch (error) {
    console.warn('Peringatan: gagal membaca file .env secara otomatis.', error);
  }
}

/**
 * Bentuk data awal produk agar selaras dengan model Product di prisma/schema.prisma.
 */
interface SeedProductItem {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  indoorHex: string;
  outdoorHex: string;
  materialNote: string;
}

/**
 * 18 koleksi awal BySifa:
 * - 9 Voal Polos (Rp75.000)
 * - 6 Pashmina Silk (Rp89.000)
 * - 3 Ciput & Inner (Rp35.000)
 */
const SEED_PRODUCTS: SeedProductItem[] = [
  // Kategori: Voal Polos (Rp75.000) — mencakup variasi stok menipis & habis
  {
    slug: 'petal-milk',
    name: 'Petal Milk',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 18,
    indoorHex: '#F6E7EA',
    outdoorHex: '#FCEFF2',
    materialNote: 'Putih merah muda susu lembut',
  },
  {
    slug: 'rose-quartz',
    name: 'Rose Quartz',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 14,
    indoorHex: '#E9C5CE',
    outdoorHex: '#F3D4DC',
    materialNote: 'Merah muda lembut cerah',
  },
  {
    slug: 'blush-cream',
    name: 'Blush Cream',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 3,
    indoorHex: '#F0DDD8',
    outdoorHex: '#F7E7E2',
    materialNote: 'Krem merona hangat',
  },
  {
    slug: 'soft-mauve',
    name: 'Soft Mauve',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 12,
    indoorHex: '#CBB1BA',
    outdoorHex: '#D9C2CA',
    materialNote: 'Ungu merah muda tenang',
  },
  {
    slug: 'porcelain-oat',
    name: 'Porcelain Oat',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 20,
    indoorHex: '#EAE2DA',
    outdoorHex: '#F3ECE5',
    materialNote: 'Krem gading bersih',
  },
  {
    slug: 'dusty-berry',
    name: 'Dusty Berry',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 0,
    indoorHex: '#B47987',
    outdoorHex: '#C48A97',
    materialNote: 'Mawar kering elegan',
  },
  {
    slug: 'warm-taupe',
    name: 'Warm Taupe',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 11,
    indoorHex: '#B6A5A0',
    outdoorHex: '#C6B6B1',
    materialNote: 'Cokelat abu netral',
  },
  {
    slug: 'silk-ivory',
    name: 'Silk Ivory',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 2,
    indoorHex: '#F4EFEA',
    outdoorHex: '#FAF7F3',
    materialNote: 'Putih tulang hangat',
  },
  {
    slug: 'almond-mist',
    name: 'Almond Mist',
    category: ProductCategory.VOAL_POLOS,
    price: 75000,
    stock: 15,
    indoorHex: '#DFD2C8',
    outdoorHex: '#EAE0D8',
    materialNote: 'Krem almond lembut',
  },

  // Kategori: Pashmina Silk (Rp89.000)
  {
    slug: 'pearl-blush',
    name: 'Pearl Blush',
    category: ProductCategory.PASHMINA_SILK,
    price: 89000,
    stock: 16,
    indoorHex: '#F3D9DF',
    outdoorHex: '#FCE7EC',
    materialNote: 'Silk mutiara merah muda halus',
  },
  {
    slug: 'champagne-silk',
    name: 'Champagne Silk',
    category: ProductCategory.PASHMINA_SILK,
    price: 89000,
    stock: 10,
    indoorHex: '#EFE3D6',
    outdoorHex: '#F8EFE4',
    materialNote: 'Krem sampanye berkilau lembut',
  },
  {
    slug: 'vintage-rose',
    name: 'Vintage Rose',
    category: ProductCategory.PASHMINA_SILK,
    price: 89000,
    stock: 0,
    indoorHex: '#C998A3',
    outdoorHex: '#D8ABB5',
    materialNote: 'Mawar klasik feminin',
  },
  {
    slug: 'warm-sand',
    name: 'Warm Sand',
    category: ProductCategory.PASHMINA_SILK,
    price: 89000,
    stock: 13,
    indoorHex: '#DECBBF',
    outdoorHex: '#EADAD0',
    materialNote: 'Pasir hangat natural',
  },
  {
    slug: 'cocoa-nude',
    name: 'Cocoa Nude',
    category: ProductCategory.PASHMINA_SILK,
    price: 89000,
    stock: 4,
    indoorHex: '#B89B93',
    outdoorHex: '#C8ADA6',
    materialNote: 'Cokelat nude lembut',
  },
  {
    slug: 'lilac-ash',
    name: 'Lilac Ash',
    category: ProductCategory.PASHMINA_SILK,
    price: 89000,
    stock: 9,
    indoorHex: '#D6C8D3',
    outdoorHex: '#E4D8E1',
    materialNote: 'Lilac keabuan tenang',
  },

  // Kategori: Ciput & Inner (Rp35.000)
  {
    slug: 'ciput-rajut-ivory',
    name: 'Ciput Rajut Ivory',
    category: ProductCategory.CIPUT_INNER,
    price: 35000,
    stock: 25,
    indoorHex: '#F3EDE6',
    outdoorHex: '#FAF6F1',
    materialNote: 'Rajut elastis tidak menekan telinga',
  },
  {
    slug: 'ciput-rajut-blush',
    name: 'Ciput Rajut Blush',
    category: ProductCategory.CIPUT_INNER,
    price: 35000,
    stock: 19,
    indoorHex: '#ECCED5',
    outdoorHex: '#F6DCE2',
    materialNote: 'Rajut halus warna kulit merona',
  },
  {
    slug: 'ciput-rajut-espresso',
    name: 'Ciput Rajut Espresso',
    category: ProductCategory.CIPUT_INNER,
    price: 35000,
    stock: 17,
    indoorHex: '#5D4849',
    outdoorHex: '#705A5B',
    materialNote: 'Rajut gelap netral untuk harian',
  },
];

/**
 * Menjalankan sinkronisasi data awal ke database secara idempotent (aman dijalankan ulang).
 * Menggunakan upsert berdasarkan `slug` agar tidak menimbulkan duplikasi produk.
 */
async function main(): Promise<void> {
  loadEnvIfNeeded();

  if (!process.env.DATABASE_URL) {
    throw new Error(
      'DATABASE_URL tidak ditemukan. Pastikan file .env ada di folder bysifa-web dan sudah disimpan.'
    );
  }

  const prisma = new PrismaClient();
  const total = SEED_PRODUCTS.length;

  try {
    console.log(`Mulai menyinkronkan ${total} koleksi awal BySifa...`);

    for (let i = 0; i < total; i++) {
      const item = SEED_PRODUCTS[i];

      await prisma.product.upsert({
        where: { slug: item.slug },
        update: item,
        create: { ...item, active: true },
      });

      console.log(`[${i + 1}/${total}] Tersinkron: ${item.name}`);
    }

    console.log(`Berhasil menyinkronkan ${total} koleksi BySifa.`);
  } catch (error) {
    console.error('Gagal melakukan seeding database BySifa:', error);
    process.exitCode = 1;
  } finally {
    // Pastikan koneksi Prisma selalu ditutup setelah proses selesai atau gagal
    await prisma.$disconnect();
  }
}

void main();