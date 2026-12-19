-- =============================================================================
-- Sri Collection — Supabase Database Schema & Seed Data
-- =============================================================================
-- How to use:
-- 1. Open your Supabase Dashboard: https://supabase.com/dashboard
-- 2. Select project: szybibumkdhaamgolxcu
-- 3. Go to SQL Editor -> New Query
-- 4. Paste this entire file and click Run.
-- =============================================================================

-- 1. Categories table
create table if not exists public.categories (
  slug text primary key,
  name text not null,
  short_name text not null,
  subtitle text not null,
  description text not null,
  image text not null,
  banner_image text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Products table
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null references public.categories(slug) on update cascade on delete restrict,
  image text not null,
  price integer not null check (price >= 0),
  discount_price integer check (discount_price is null or discount_price >= 0),
  color text not null,
  color_hex text not null,
  fabric text not null,
  description text not null,
  date_added date not null default current_date,
  availability text not null default 'In Stock'
    check (availability in ('In Stock', 'Limited Stock', 'Made to Order')),
  popularity integer not null default 50 check (popularity >= 0 and popularity <= 100),
  is_new_arrival boolean not null default false,
  is_featured boolean not null default false,
  specifications jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- Helpful indexes for filtering & sorting
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_products_date_added on public.products(date_added desc);
create index if not exists idx_products_price on public.products(price);

-- 3. Row Level Security (public read-only showcase catalogue)
alter table public.categories enable row level security;
alter table public.products enable row level security;

drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories"
  on public.categories
  for select
  using (true);

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products
  for select
  using (true);

-- 4. Seed Categories (safe to re-run)
insert into public.categories (slug, name, short_name, subtitle, description, image, banner_image, sort_order)
values
  (
    'sarees',
    'Sarees',
    'Sarees',
    'Handloom Silks, Organza & Banarasi',
    'Timeless drapes woven with heritage zari borders, pure mulberry silk, and airy handloom blends crafted for weddings and festive occasions.',
    './images/saree-1.jpg',
    './images/featured-banner.jpg',
    1
  ),
  (
    'half-sarees',
    'Half Sarees',
    'Half Sarees',
    'Traditional Langa Voni & Pattu Pavadai',
    'Graceful South Indian half sarees pairing richly bordered silk skirts with contrasting dupattas for celebrations and cherished family gatherings.',
    './images/half-saree-2.jpg',
    './images/half-saree-2.jpg',
    2
  ),
  (
    'dresses',
    'Dresses',
    'Dresses',
    'Anarkalis, Kurta Sets & Lehengas',
    'Effortlessly refined ethnic ensembles — from hand-embroidered Chikankari Anarkalis to regal velvet lehengas and everyday festive kurtas.',
    './images/dress-1.jpg',
    './images/dress-1.jpg',
    3
  ),
  (
    'imitation-jewellery',
    'Imitation Jewellery',
    'Jewellery',
    'Temple Gold, Kundan & Antique Kemp',
    'Artisan-finished temple harams, bridal Kundan chokers, Kemp jhumkas, and emerald-studded bangles that elevate every ethnic silhouette.',
    './images/jewellery-3.jpg',
    './images/jewellery-3.jpg',
    4
  )
on conflict (slug) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  subtitle = excluded.subtitle,
  description = excluded.description,
  image = excluded.image,
  banner_image = excluded.banner_image,
  sort_order = excluded.sort_order;

-- 5. Seed Products (safe to re-run)
insert into public.products (
  id, name, category, image, price, discount_price, color, color_hex,
  fabric, description, date_added, availability, popularity,
  is_new_arrival, is_featured, specifications
)
values
  (
    'saree-1',
    'Kanjivaram Zari Silk Saree',
    'sarees',
    './images/saree-1.jpg',
    14500, 12499,
    'Crimson Maroon', '#8B1E2D',
    'Kanjivaram Silk',
    'A classic crimson maroon Kanjivaram silk saree finished with an heirloom antique gold zari temple border and woven pallu. Designed to drape with structured grace for bridal rituals, muhurthams, and grand festive evenings.',
    '2026-12-15', 'In Stock', 98, true, true,
    '[{"label":"Fabric","value":"Pure Kanjivaram Silk"},{"label":"Color","value":"Crimson Maroon & Antique Gold"},{"label":"Saree Length","value":"5.5 meters"},{"label":"Blouse Piece","value":"0.8 meters (Unstitched matching silk)"},{"label":"Weave / Work","value":"Handwoven Zari Temple Border"},{"label":"Occasion","value":"Wedding, Bridal & Festive"},{"label":"Wash Care","value":"Dry Clean Only"}]'::jsonb
  ),
  (
    'saree-2',
    'Banarasi Brocade Tissue Saree',
    'sarees',
    './images/featured-banner.jpg',
    11800, 9950,
    'Royal Gold', '#C69C47',
    'Banarasi Silk',
    'Luminous royal gold Banarasi brocade tissue saree woven with intricate floral jaal motifs. Its subtle metallic sheen catches warm evening light effortlessly, making it a timeless choice for receptions and celebrations.',
    '2026-12-12', 'In Stock', 92, true, true,
    '[{"label":"Fabric","value":"Banarasi Tissue Silk"},{"label":"Color","value":"Royal Gold"},{"label":"Saree Length","value":"5.5 meters"},{"label":"Blouse Piece","value":"0.8 meters (Unstitched brocade)"},{"label":"Weave / Work","value":"Woven Floral Zari Brocade"},{"label":"Occasion","value":"Reception & Festive"},{"label":"Wash Care","value":"Dry Clean Only"}]'::jsonb
  ),
  (
    'saree-3',
    'Pastel Sage Organza Floral Saree',
    'sarees',
    './images/hero-banner.jpg',
    5400, null,
    'Sage Green', '#71816D',
    'Pure Organza',
    'Feather-light pastel sage green organza saree adorned with delicate hand-painted ivory and blush floral motifs. Finished with a dainty scalloped zari edge for effortless daytime celebrations and intimate gatherings.',
    '2026-12-09', 'Limited Stock', 85, true, false,
    '[{"label":"Fabric","value":"Pure Organza"},{"label":"Color","value":"Sage Green with Ivory Florals"},{"label":"Saree Length","value":"5.5 meters"},{"label":"Blouse Piece","value":"0.8 meters (Unstitched silk blend)"},{"label":"Weave / Work","value":"Hand-Painted Floral & Scallop Border"},{"label":"Occasion","value":"Day Festive, Brunch & Pooja"},{"label":"Wash Care","value":"Dry Clean Recommended"}]'::jsonb
  ),
  (
    'saree-4',
    'Chanderi Handloom Cotton Silk Saree',
    'sarees',
    './images/saree-1.jpg',
    4850, 4200,
    'Ivory Cream', '#E8DEC8',
    'Chanderi Cotton Silk',
    'Understated ivory cream Chanderi handloom cotton silk saree embellished with fine coin buttis and a crisp gold zari border. Breathable and refined, ideal for warm festive mornings and cultural occasions.',
    '2026-11-28', 'In Stock', 79, false, false,
    '[{"label":"Fabric","value":"Chanderi Cotton Silk"},{"label":"Color","value":"Ivory Cream & Gold"},{"label":"Saree Length","value":"5.5 meters"},{"label":"Blouse Piece","value":"0.8 meters (Unstitched matching)"},{"label":"Weave / Work","value":"Handloom Coin Butti & Zari Edge"},{"label":"Occasion","value":"Pooja, Daytime Festive & Semi-Formal"},{"label":"Wash Care","value":"Gentle Dry Clean Only"}]'::jsonb
  ),
  (
    'half-saree-1',
    'Pattu Pavadai Festive Half Saree',
    'half-sarees',
    './images/half-saree-2.jpg',
    9500, 8150,
    'Deep Emerald', '#1E5B45',
    'Kanjivaram Silk',
    'Traditional South Indian deep emerald Kanchipuram silk half saree featuring a grand antique gold zari border paired with a contrasting maroon silk blouse piece and graceful pleated voni.',
    '2026-12-14', 'In Stock', 95, true, true,
    '[{"label":"Fabric","value":"Kanchipuram Silk"},{"label":"Color","value":"Deep Emerald & Maroon"},{"label":"Set Includes","value":"Lehenga Skirt, Voni & Blouse Piece"},{"label":"Voni Length","value":"2.5 meters"},{"label":"Weave / Work","value":"Traditional Zari Border"},{"label":"Occasion","value":"Weddings, Half-Saree Function & Festive"},{"label":"Wash Care","value":"Dry Clean Only"}]'::jsonb
  ),
  (
    'half-saree-2',
    'Peacock Blue Zari Langa Voni',
    'half-sarees',
    './images/half-saree-2.jpg',
    8900, null,
    'Peacock Teal', '#1F6E7A',
    'Banarasi Silk',
    'Rich peacock teal Banarasi silk langa voni crafted with shimmering gold brocade motifs and complemented by a luminous soft peach-gold dupatta that drapes effortlessly.',
    '2026-12-06', 'In Stock', 88, false, true,
    '[{"label":"Fabric","value":"Banarasi Silk"},{"label":"Color","value":"Peacock Teal & Peach Gold"},{"label":"Set Includes","value":"Flared Skirt, Dupatta & Unstitched Blouse"},{"label":"Voni Length","value":"2.5 meters"},{"label":"Weave / Work","value":"All-Over Gold Brocade"},{"label":"Occasion","value":"Sangeet, Engagement & Festivals"},{"label":"Wash Care","value":"Dry Clean Only"}]'::jsonb
  ),
  (
    'half-saree-3',
    'Rose Blush Embroidered Half Saree',
    'half-sarees',
    './images/hero-banner.jpg',
    6750, 5899,
    'Rose Pink', '#C96D7D',
    'Soft Georgette',
    'Feminine rose blush georgette half saree illuminated with delicate pearl and zari border detailing. Lightweight and twirl-ready for modern celebrations and pre-wedding festivities.',
    '2026-12-10', 'Limited Stock', 84, true, false,
    '[{"label":"Fabric","value":"Soft Georgette with Silk Lining"},{"label":"Color","value":"Rose Blush Pink"},{"label":"Set Includes","value":"Skirt, Embroidered Voni & Blouse Piece"},{"label":"Voni Length","value":"2.4 meters"},{"label":"Weave / Work","value":"Pearl & Fine Zari Embroidery"},{"label":"Occasion","value":"Reception, Haldi & Party Wear"},{"label":"Wash Care","value":"Dry Clean Only"}]'::jsonb
  ),
  (
    'half-saree-4',
    'Marigold Yellow Organza Half Saree',
    'half-sarees',
    './images/featured-banner.jpg',
    7200, 6400,
    'Mustard Gold', '#D4A037',
    'Pure Organza',
    'Radiant marigold mustard organza half saree designed with a scalloped gold zari border and an ethereal ivory woven dupatta. A joyous pick for Haldi ceremonies and festive mornings.',
    '2026-11-24', 'Made to Order', 81, false, false,
    '[{"label":"Fabric","value":"Pure Organza"},{"label":"Color","value":"Marigold Yellow & Ivory"},{"label":"Set Includes","value":"Organza Skirt, Woven Dupatta & Blouse Piece"},{"label":"Voni Length","value":"2.5 meters"},{"label":"Weave / Work","value":"Scalloped Gold Zari Detailing"},{"label":"Occasion","value":"Haldi, Mehendi & Festive"},{"label":"Wash Care","value":"Dry Clean Only"}]'::jsonb
  ),
  (
    'dress-1',
    'Ivory Chikankari Anarkali Suit',
    'dresses',
    './images/dress-1.jpg',
    4600, 3850,
    'Ivory Cream', '#E8DEC8',
    'Mulmul Cotton',
    'Graceful ivory cream Anarkali crafted from breathable mulmul cotton with intricate hand-done Chikankari embroidery and paired with a sheer organza dupatta.',
    '2026-12-13', 'In Stock', 93, true, true,
    '[{"label":"Fabric","value":"Mulmul Cotton with Organza Dupatta"},{"label":"Color","value":"Ivory Cream"},{"label":"Set Includes","value":"Anarkali Kurta, Bottom & Dupatta"},{"label":"Available Sizes","value":"S, M, L, XL (Confirm on Enquiry)"},{"label":"Work","value":"Hand-Embroidered Chikankari"},{"label":"Occasion","value":"Festive Daywear & Intimate Events"},{"label":"Wash Care","value":"Gentle Hand Wash / Dry Clean"}]'::jsonb
  ),
  (
    'dress-2',
    'Plum Velvet Embroidered Lehenga Set',
    'dresses',
    './images/hero-banner.jpg',
    12900, 10999,
    'Deep Plum', '#5B2C52',
    'Silk Velvet',
    'Opulent deep plum silk velvet lehenga choli enriched with antique gold zardozi border embroidery and complemented by a delicate sheer net dupatta for grand evening soirées.',
    '2026-12-08', 'Limited Stock', 91, true, false,
    '[{"label":"Fabric","value":"Plush Silk Velvet & Soft Net"},{"label":"Color","value":"Deep Plum & Antique Gold"},{"label":"Set Includes","value":"Flared Lehenga, Choli & Dupatta"},{"label":"Work","value":"Antique Zardozi & Sequin Border"},{"label":"Occasion","value":"Sangeet, Reception & Winter Weddings"},{"label":"Wash Care","value":"Dry Clean Only"}]'::jsonb
  ),
  (
    'dress-3',
    'Terracotta Bandhani Kurta Set',
    'dresses',
    './images/dress-1.jpg',
    3950, null,
    'Terracotta', '#B5533C',
    'Chanderi Cotton Silk',
    'Earthy terracotta rust straight kurta set adorned with classic Bandhani motifs, styled with tailored trousers and a lightweight zari-edged Chanderi dupatta.',
    '2026-11-30', 'In Stock', 77, false, false,
    '[{"label":"Fabric","value":"Chanderi Cotton Silk"},{"label":"Color","value":"Terracotta Rust"},{"label":"Set Includes","value":"Straight Kurta, Pants & Dupatta"},{"label":"Available Sizes","value":"S, M, L, XL, XXL"},{"label":"Work","value":"Bandhani Print & Zari Edging"},{"label":"Occasion","value":"Festive Workwear & Family Visits"},{"label":"Wash Care","value":"Dry Clean Recommended"}]'::jsonb
  ),
  (
    'dress-4',
    'Sage Floral Printed Kurti & Dupatta',
    'dresses',
    './images/dress-1.jpg',
    3200, 2699,
    'Sage Green', '#71816D',
    'Soft Georgette',
    'Breezy sage green floral printed georgette kurti paired with wide-leg palazzos and a matching bordered dupatta. Thoughtfully tailored for understated charm and all-day comfort.',
    '2026-12-03', 'In Stock', 82, false, false,
    '[{"label":"Fabric","value":"Soft Georgette with Cotton Lining"},{"label":"Color","value":"Sage Green & Blush Floral"},{"label":"Set Includes","value":"Kurti, Palazzo & Dupatta"},{"label":"Available Sizes","value":"S, M, L, XL"},{"label":"Occasion","value":"Brunch, Pooja & Casual Festive"},{"label":"Wash Care","value":"Gentle Cold Wash"}]'::jsonb
  ),
  (
    'jewellery-1',
    'Temple Lakshmi Matte Gold Haram',
    'imitation-jewellery',
    './images/jewellery-3.jpg',
    2850, 2299,
    'Royal Gold', '#C69C47',
    'Antique Matte Gold',
    'Heirloom-inspired South Indian matte gold Temple Lakshmi long haram crafted with fine nakshi detailing and paired with matching jhumka studs. Ideal alongside Kanjivaram and half sarees.',
    '2026-12-16', 'In Stock', 96, true, true,
    '[{"label":"Material","value":"Antique Matte Gold-Plated Brass"},{"label":"Finish","value":"Traditional Temple Nakshi Finish"},{"label":"Set Includes","value":"Long Haram & Matching Jhumkas"},{"label":"Closure","value":"Adjustable Tassel Dori"},{"label":"Occasion","value":"Bridal, Temple Wear & Festivals"},{"label":"Care","value":"Store in air-tight pouch away from perfume"}]'::jsonb
  ),
  (
    'jewellery-2',
    'Kundan Pearl Bridal Choker Set',
    'imitation-jewellery',
    './images/featured-banner.jpg',
    3400, 2850,
    'Ivory Cream', '#E8DEC8',
    'Kundan & Pearl',
    'Refined bridal Kundan and ivory pearl choker necklace set complete with matching chandbali earrings and a delicate maang tikka. Effortlessly frames silk sarees and pastel lehengas.',
    '2026-12-11', 'In Stock', 90, true, false,
    '[{"label":"Material","value":"Alloy Base with Kundan Stones & Pearls"},{"label":"Color","value":"Ivory Pearl & Soft Gold"},{"label":"Set Includes","value":"Choker, Chandbalis & Maang Tikka"},{"label":"Closure","value":"Adjustable Thread Dori"},{"label":"Occasion","value":"Bridal, Reception & Sangeet"},{"label":"Care","value":"Wipe gently with a soft dry cloth"}]'::jsonb
  ),
  (
    'jewellery-3',
    'Antique Kemp Jhumka Earrings',
    'imitation-jewellery',
    './images/jewellery-3.jpg',
    1250, null,
    'Crimson Maroon', '#8B1E2D',
    'Antique Matte Gold',
    'Classic bell-shaped antique matte gold jhumkas studded with deep Kemp ruby-maroon stones and finished with luminous pearl drops for a timeless South Indian accent.',
    '2026-12-01', 'Limited Stock', 86, false, false,
    '[{"label":"Material","value":"Antique Matte Gold-Plated Alloy"},{"label":"Stones","value":"Kemp Maroon Stones & Faux Pearls"},{"label":"Closure","value":"Secure Push-Back Post"},{"label":"Weight","value":"Lightweight Comfortable Wear"},{"label":"Occasion","value":"Festive, Weddings & Everyday Ethnic"},{"label":"Care","value":"Keep dry and avoid direct sprays"}]'::jsonb
  ),
  (
    'jewellery-4',
    'Emerald Stone Gold-Plated Bangles',
    'imitation-jewellery',
    './images/featured-banner.jpg',
    1650, 1350,
    'Deep Emerald', '#1E5B45',
    'Gold-Plated Brass',
    'Artisan-carved gold-plated brass bangles accented with deep emerald green stones and dainty pearl borders. Designed to stack gracefully for weddings and festive rituals.',
    '2026-11-26', 'In Stock', 80, false, false,
    '[{"label":"Material","value":"Gold-Plated Brass"},{"label":"Stones","value":"Emerald Green & Pearl Accents"},{"label":"Set Includes","value":"Set of 2 Statement Bangles"},{"label":"Sizes Available","value":"2.4, 2.6, 2.8 (Confirm on Enquiry)"},{"label":"Occasion","value":"Weddings, Pooja & Festive"},{"label":"Care","value":"Store flat in soft velvet box"}]'::jsonb
  )
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  image = excluded.image,
  price = excluded.price,
  discount_price = excluded.discount_price,
  color = excluded.color,
  color_hex = excluded.color_hex,
  fabric = excluded.fabric,
  description = excluded.description,
  date_added = excluded.date_added,
  availability = excluded.availability,
  popularity = excluded.popularity,
  is_new_arrival = excluded.is_new_arrival,
  is_featured = excluded.is_featured,
  specifications = excluded.specifications;

