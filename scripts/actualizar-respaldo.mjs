// Copia el catálogo público de Supabase a data/catalogo.json, que la tienda
// muestra solo si la base de datos no responde. Uso: npm run actualizar-respaldo
import { writeFileSync } from 'node:fs';
import { CONFIG } from '../js/config.js';

const headers = { apikey: CONFIG.SUPABASE_ANON_KEY, Authorization: `Bearer ${CONFIG.SUPABASE_ANON_KEY}` };
const res = await fetch(`${CONFIG.SUPABASE_URL}/rest/v1/products?select=*&status=neq.Inactivo&order=sku`, { headers });
if (!res.ok) throw new Error(`Supabase respondió ${res.status}`);
const rows = await res.json();
if (!rows.length) throw new Error('La base de datos no devolvió perfumes; no se modificó el respaldo.');
const keep = ['sku', 'name', 'brand', 'gender', 'perfume_type', 'description', 'bottle_ml', 'price_bottle',
  'price_5ml', 'price_10ml', 'discount_pct', 'image', 'featured', 'is_new', 'status'];
const storage = `${CONFIG.SUPABASE_URL}/storage/v1/object/public/${CONFIG.STORAGE_BUCKET}/`;
const out = rows.map((p) => ({
  ...Object.fromEntries(keep.map((k) => [k, p[k]])),
  image: p.image && !p.image.includes('/') ? storage + encodeURIComponent(p.image) : p.image,
  stock_tracking: false,
}));
writeFileSync(new URL('../data/catalogo.json', import.meta.url), JSON.stringify(out, null, 1) + '\n');
console.log(`Respaldo actualizado: ${out.length} perfumes`);
