/**
 * Script tự động tìm và tải ảnh món ăn tự do (CC0, CC BY, CC BY-SA, Public Domain)
 * từ Wikimedia Commons qua MediaWiki API cho MealMate.
 *
 * Cách dùng:
 *   node scripts/fetch-images.js --groups --limit=15  # Tìm ảnh dùng chung theo nhóm searchKeyword
 *   node scripts/fetch-images.js --limit=20           # Tìm ảnh riêng cho từng món chưa có ảnh
 *
 * Lưu ý:
 * - Tối đa ~1 yêu cầu / giây (tôn trọng rate limit MediaWiki API).
 * - Không cào Google Images, không hotlink.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { DISHES } from '../data/dishes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const RAW_DIR = path.join(ROOT_DIR, 'images', 'raw');
const OUT_DIR = path.join(ROOT_DIR, 'images', 'dishes');
const GROUPS_DIR = path.join(ROOT_DIR, 'images', 'groups');
const DISHES_PATH = path.join(ROOT_DIR, 'data', 'dishes.js');
const IMAGE_GROUPS_PATH = path.join(__dirname, 'image-groups.json');
const CREDITS_MD_PATH = path.join(ROOT_DIR, 'CREDITS.md');
const MISSING_CSV_PATH = path.join(__dirname, 'missing-images.csv');
const MISSING_GROUPS_CSV_PATH = path.join(__dirname, 'missing-groups.csv');
const CREDITS_INPUT_CSV_PATH = path.join(__dirname, 'credits-input.csv');

const USER_AGENT = 'MealMateFoodApp/1.0 (https://github.com/nguyenphuonglinh3407-source/gap-gi-an-nay; educational-noncommercial) Node.js';
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';
const REQUEST_DELAY_MS = 1100; // ~1 yêu cầu mỗi giây
const MAX_SIZE_BYTES = 100 * 1024; // 100KB
const MAX_DIMENSION = 800;

const KNOWN_ROOT_DISHES = [
  'phở bò', 'phở gà', 'phở cuốn', 'phở chay',
  'bún chả', 'bún bò huế', 'bún đậu', 'bún riêu', 'bún thịt nướng',
  'bún mắm', 'bún thang', 'bún cá', 'bún mọc', 'bún bò',
  'bánh mì', 'bánh xèo', 'bánh cuốn', 'bánh canh', 'bánh bao', 'bánh giò',
  'bánh bèo', 'bánh đa cua', 'bánh đúc', 'bánh tráng trộn', 'bánh tráng nướng',
  'cơm tấm', 'cơm gà', 'cơm chiên', 'cơm niêu', 'cơm rang', 'cơm trộn',
  'hủ tiếu', 'mì quảng', 'cao lầu', 'miến lươn', 'miến xào',
  'xôi xéo', 'xôi gấc', 'xôi gà', 'xôi khúc', 'cháo lòng', 'cháo sườn', 'cháo ếch',
  'gỏi cuốn', 'nem chua rán', 'nem rán', 'chả giò', 'chả cá',
  'lẩu thái', 'lẩu bò', 'lẩu gà', 'lẩu mắm', 'lẩu dê', 'lẩu ếch', 'lẩu nấm', 'lẩu kim chi',
  'cà phê', 'bạc xỉu', 'trà sữa', 'trà đào', 'nước mía',
  'sinh tố bơ', 'chè bưởi', 'kombucha', 'matcha',
  'mì ý', 'bít tết', 'sushi', 'ramen', 'khoai tây chiên', 'khoai lang kén'
];

const STOP_WORDS = new Set([
  'chay', 'mặn', 'nóng', 'hổi', 'giòn', 'rụm', 'tan', 'thơm', 'lừng', 'ngon',
  'đậm', 'đà', 'thanh', 'mát', 'béo', 'ngậy', 'cay', 'nồng', 'xè', 'ngọt',
  'chua', 'sần', 'sật', 'vàng', 'ươm', 'hà', 'nội', 'sài', 'gòn', 'huế',
  'đà', 'nẵng', 'miền', 'tây', 'trung', 'bắc', 'kiểu', 'truyền', 'thống',
  'đặc', 'biệt', 'thập', 'cẩm', 'tự', 'chọn', 'siêu', 'cực', 'nhất', 'tươi'
]);

const BANNED_KEYWORDS = [
  'logo', 'icon', 'map', 'diagram', 'chart', 'flag', 'coat of arms', 'banner',
  'poster', 'menu', 'sign', 'portrait', 'selfie', 'person', 'people', 'chef',
  'cook', 'vendor', 'building', 'street view', 'illustration', 'drawing',
  'sketch', 'cartoon', 'vector', 'infographic', 'text', 'screenshot', 'stamp'
];

let lastRequestTime = 0;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function rateLimitedFetch(url, options = {}) {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < REQUEST_DELAY_MS) {
    await sleep(REQUEST_DELAY_MS - elapsed);
  }
  lastRequestTime = Date.now();

  return fetch(url, {
    ...options,
    headers: {
      'User-Agent': USER_AGENT,
      ...(options.headers || {})
    }
  });
}

function toSlug(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function stripHtml(html) {
  return String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractRootDishName(name) {
  const lower = name.toLowerCase().trim();
  for (const root of KNOWN_ROOT_DISHES) {
    if (lower.includes(root)) {
      return root;
    }
  }
  const words = lower.split(/\s+/).filter(w => !STOP_WORDS.has(w));
  return words.slice(0, Math.min(3, words.length)).join(' ') || lower;
}

function isFreeLicense(licenseName) {
  if (!licenseName) return false;
  const norm = licenseName.trim().toUpperCase();
  if (norm.includes('NC') || norm.includes('ND') || norm.includes('FAIR USE') || norm.includes('COPYRIGHT')) {
    return false;
  }
  return (
    norm.includes('CC0') ||
    norm.includes('CC-ZERO') ||
    norm.includes('PUBLIC DOMAIN') ||
    /^PD($|[\s-])/.test(norm) ||
    /CC[\s-]?BY([\s-]?SA)?/.test(norm)
  );
}

function evaluateCandidate(page) {
  const title = (page.title || '').toLowerCase();
  const info = page.imageinfo && page.imageinfo[0];
  if (!info || !info.url) return null;

  const allowedMimes = new Set(['image/jpeg', 'image/png', 'image/webp']);
  if (!allowedMimes.has(info.mime)) return null;

  if (!info.width || !info.height || info.width < 400 || info.height < 300) return null;
  const aspect = Math.max(info.width / info.height, info.height / info.width);
  if (aspect > 2.5) return null;

  const meta = info.extmetadata || {};
  const licenseShort = stripHtml(meta.LicenseShortName?.value || '');
  if (!isFreeLicense(licenseShort)) return null;

  const artist = stripHtml(meta.Artist?.value || meta.Credit?.value || '');
  const isPdOrCc0 = /CC0|PUBLIC DOMAIN|PD/i.test(licenseShort);
  if (!isPdOrCc0 && !artist) return null;

  const desc = stripHtml(meta.ImageDescription?.value || '').toLowerCase();
  const categories = stripHtml(meta.Categories?.value || '').toLowerCase();
  const combinedText = `${title} ${desc} ${categories}`;

  for (const banned of BANNED_KEYWORDS) {
    if (combinedText.includes(banned)) {
      return null;
    }
  }

  return {
    title: page.title,
    url: info.url,
    descriptionUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`,
    mime: info.mime,
    width: info.width,
    height: info.height,
    credit: artist || 'Public Domain',
    license: licenseShort
  };
}

async function searchWikimediaCommons(query) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6',
    gsrsearch: `${query} filetype:bitmap`,
    gsrlimit: '10',
    prop: 'imageinfo',
    iiprop: 'url|mime|size|extmetadata',
    format: 'json',
    origin: '*'
  });

  const url = `${COMMONS_API}?${params.toString()}`;
  const res = await rateLimitedFetch(url);
  if (!res.ok) {
    throw new Error(`MediaWiki API trả lỗi HTTP ${res.status}`);
  }
  const data = await res.json();
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
  pages.sort((a, b) => (a.index || 999) - (b.index || 999));

  for (const page of pages) {
    const candidate = evaluateCandidate(page);
    if (candidate) return candidate;
  }
  return null;
}

async function downloadAndConvertImage(candidate, slug, targetDir, relativePrefix) {
  const res = await rateLimitedFetch(candidate.url);
  if (!res.ok) {
    throw new Error(`Tải ảnh thất bại HTTP ${res.status}`);
  }
  const arrayBuf = await res.arrayBuffer();
  const rawBuffer = Buffer.from(arrayBuf);

  const ext = candidate.mime === 'image/png' ? '.png' : candidate.mime === 'image/webp' ? '.webp' : '.jpg';
  const rawPath = path.join(RAW_DIR, `${slug}${ext}`);
  await fs.writeFile(rawPath, rawBuffer);

  const webpFileName = `${slug}.webp`;
  const outPath = path.join(targetDir, webpFileName);

  let quality = 82;
  let webpBuffer = null;
  while (quality >= 26) {
    webpBuffer = await sharp(rawBuffer)
      .rotate()
      .resize({
        width: MAX_DIMENSION,
        height: MAX_DIMENSION,
        fit: 'inside',
        withoutEnlargement: true
      })
      .webp({ quality })
      .toBuffer();

    if (webpBuffer.length <= MAX_SIZE_BYTES) {
      break;
    }
    quality -= 8;
  }

  await fs.writeFile(outPath, webpBuffer);
  return {
    relativeImagePath: `${relativePrefix}/${webpFileName}`,
    sizeKB: (webpBuffer.length / 1024).toFixed(1),
    quality
  };
}

function escapeJsSingleQuote(str) {
  return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function updateDishInSource(sourceText, dishId, fields) {
  const idPattern = new RegExp(`(\\{[^{}]*?id:\\s*'${dishId}'[^{}]*?)\\}`, 's');
  const match = sourceText.match(idPattern);
  if (!match) {
    throw new Error(`Không tìm thấy món ${dishId} trong data/dishes.js`);
  }

  let block = match[1];
  block = block.replace(/,\s*\n\s*(?:image|imageAlt|imageCredit|imageSource|imageLicense|imageApproved):\s*(?:'[^']*'|true|false)/g, '');
  block = block.replace(/\s+$/g, '');

  const extraLines = [
    `    image: '${escapeJsSingleQuote(fields.image)}'`,
    `    imageAlt: '${escapeJsSingleQuote(fields.imageAlt)}'`,
    `    imageCredit: '${escapeJsSingleQuote(fields.imageCredit)}'`,
    `    imageSource: '${escapeJsSingleQuote(fields.imageSource)}'`,
    `    imageLicense: '${escapeJsSingleQuote(fields.imageLicense)}'`,
    `    imageApproved: false`
  ];

  const updatedBlock = `${block},\n${extraLines.join(',\n')}\n  }`;
  return sourceText.replace(match[0], updatedBlock);
}

async function loadImageGroupsJson() {
  try {
    const raw = await fs.readFile(IMAGE_GROUPS_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function writeCreditsMarkdown(dishes, imageGroups = {}) {
  const withImg = dishes.filter(d => d.image);
  const dishRows = withImg.length > 0
    ? withImg.map(d => {
        const credit = d.imageCredit || '*(Thiếu chủ ảnh)*';
        const license = d.imageLicense || '*(Thiếu giấy phép)*';
        const source = d.imageSource ? `[Xem nguồn](${d.imageSource})` : '—';
        return `| ${d.id} | ${d.name} | \`${d.image}\` | ${credit} | ${license} | ${source} |`;
      })
    : ['| *(Chưa có món nào có ảnh riêng)* | | | | | |'];

  const groupEntries = Object.entries(imageGroups);
  const groupRows = groupEntries.length > 0
    ? groupEntries.map(([kw, info]) => {
        const credit = info.imageCredit || '*(Thiếu chủ ảnh)*';
        const license = info.imageLicense || '*(Thiếu giấy phép)*';
        const source = info.imageSource ? `[Xem nguồn](${info.imageSource})` : '—';
        return `| ${kw} | \`${info.image}\` | ${credit} | ${license} | ${source} |`;
      })
    : ['| *(Chưa có nhóm nào có ảnh dùng chung)* | | | | |'];

  const md = [
    '# Nguồn ảnh món ăn (Image Credits) — MealMate',
    '',
    'Tài liệu này được cập nhật tự động từ dữ liệu trong `data/dishes.js` và `scripts/image-groups.json`.',
    '',
    '## 1. Ảnh riêng từng món',
    '',
    '| ID | Tên món | Ảnh | Chủ ảnh / Tác giả | Giấy phép | Nguồn |',
    '|---|---|---|---|---|---|',
    ...dishRows,
    '',
    '## 2. Ảnh dùng chung theo nhóm (`searchKeyword`)',
    '',
    '| Từ khóa nhóm (`searchKeyword`) | Ảnh | Chủ ảnh / Tác giả | Giấy phép | Nguồn |',
    '|---|---|---|---|---|',
    ...groupRows,
    ''
  ].join('\n');

  await fs.writeFile(CREDITS_MD_PATH, md, 'utf-8');
}

function csvEscape(val) {
  const s = String(val || '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

async function updateMissingGroupsAndCreditsCsv(allDishes, imageGroups) {
  const missingByGroup = new Map();
  for (const d of allDishes) {
    if (!d.image) {
      const kw = (d.searchKeyword || extractRootDishName(d.name)).trim();
      if (!imageGroups[kw]) {
        missingByGroup.set(kw, (missingByGroup.get(kw) || 0) + 1);
      }
    }
  }

  const sortedMissing = [...missingByGroup.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  // 1. Ghi scripts/missing-groups.csv
  const missingGroupLines = ['searchKeyword,so_mon,ten_file_goi_y'];
  for (const [kw, count] of sortedMissing) {
    const slug = toSlug(kw);
    missingGroupLines.push(`${csvEscape(kw)},${count},${csvEscape(`${slug}.jpg`)}`);
  }
  await fs.writeFile(MISSING_GROUPS_CSV_PATH, missingGroupLines.join('\n') + '\n', 'utf-8');

  // 2. Cập nhật scripts/credits-input.csv: giữ dòng đã điền, bổ sung dòng cho nhóm thiếu
  const existingMap = new Map();
  try {
    const oldCsv = await fs.readFile(CREDITS_INPUT_CSV_PATH, 'utf-8');
    const lines = oldCsv.split(/\r?\n/).filter(Boolean);
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',');
      const slug = (cols[0] || '').replace(/^"|"$/g, '').trim();
      if (slug) existingMap.set(slug, lines[i]);
    }
  } catch {
    // Tạo mới nếu chưa có
  }

  const creditLines = ['slug,chu_anh,link_nguon,giay_phep'];
  for (const [, line] of existingMap) {
    creditLines.push(line);
  }
  for (const [kw] of sortedMissing) {
    const slug = toSlug(kw);
    if (!existingMap.has(slug)) {
      creditLines.push(`${csvEscape(slug)},,,`);
    }
  }
  await fs.writeFile(CREDITS_INPUT_CSV_PATH, creditLines.join('\n') + '\n', 'utf-8');
}

async function runGroupFetchMode(batchLimit) {
  const imageGroups = await loadImageGroupsJson();

  // Gom các món chưa có ảnh theo searchKeyword
  const groupCounts = new Map();
  for (const dish of DISHES) {
    if (!dish.image) {
      const kw = (dish.searchKeyword || extractRootDishName(dish.name)).trim();
      groupCounts.set(kw, (groupCounts.get(kw) || 0) + 1);
    }
  }

  // Lọc các nhóm chưa có ảnh trong image-groups.json (hoặc thiếu file)
  const pendingGroups = [];
  for (const [kw, count] of groupCounts.entries()) {
    const entry = imageGroups[kw];
    if (!entry || !entry.image) {
      pendingGroups.push([kw, count]);
    } else {
      try {
        await fs.access(path.join(ROOT_DIR, entry.image));
      } catch {
        pendingGroups.push([kw, count]);
      }
    }
  }

  // Ưu tiên nhóm có nhiều món nhất trước
  pendingGroups.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const batch = pendingGroups.slice(0, batchLimit);
  console.log(`🔍 Có ${pendingGroups.length} nhóm chưa có ảnh dùng chung. Đang tìm lô ${batch.length} nhóm theo searchKeyword...\n`);

  const foundGroups = [];
  const notFoundGroups = [];

  for (let i = 0; i < batch.length; i++) {
    const [kw, dishCount] = batch[i];
    const slug = toSlug(kw);
    const noAccentKw = slug.replace(/-/g, ' ');

    console.log(`[${i + 1}/${batch.length}] Nhóm "${kw}" (${dishCount} món) -> tìm Wikimedia Commons...`);

    let candidate = null;
    try {
      candidate = await searchWikimediaCommons(kw);
      if (!candidate && noAccentKw !== kw) {
        candidate = await searchWikimediaCommons(noAccentKw);
      }
    } catch (err) {
      console.warn(`   ⚠️ Lỗi API: ${err.message}`);
    }

    if (!candidate) {
      console.log(`   ❌ Chưa tìm thấy ảnh giấy phép tự do cho nhóm "${kw}"`);
      notFoundGroups.push(kw);
      continue;
    }

    try {
      const { relativeImagePath, sizeKB, quality } = await downloadAndConvertImage(candidate, slug, GROUPS_DIR, 'images/groups');
      imageGroups[kw] = {
        image: relativeImagePath,
        imageAlt: `Ảnh minh họa ${kw}`,
        imageCredit: candidate.credit,
        imageSource: candidate.descriptionUrl,
        imageLicense: candidate.license,
        imageApproved: false
      };
      foundGroups.push({ kw, dishCount, image: relativeImagePath, sizeKB });
      console.log(`   ⏳ Đã tải (chờ duyệt imageApproved=false): ${relativeImagePath} (${sizeKB} KB, q=${quality}) | ${candidate.license} | ${candidate.credit}`);
    } catch (err) {
      console.warn(`   ⚠️ Lỗi tải/nén ảnh: ${err.message}`);
      notFoundGroups.push(kw);
    }
  }

  await fs.writeFile(IMAGE_GROUPS_PATH, JSON.stringify(imageGroups, null, 2) + '\n', 'utf-8');
  await writeCreditsMarkdown(DISHES, imageGroups);
  await updateMissingGroupsAndCreditsCsv(DISHES, imageGroups);

  console.log('\n=== TỔNG KẾT LÔ TÌM ẢNH NHÓM ===');
  console.log(`✅ Tìm được: ${foundGroups.length}/${batch.length} nhóm (${foundGroups.map(g => g.kw).join(', ') || 'không có'})`);
  console.log(`❌ Chưa tìm được: ${notFoundGroups.length}/${batch.length} nhóm (${notFoundGroups.join(', ') || 'không có'})`);
  console.log(`📊 Tổng nhóm đã có ảnh dùng chung: ${Object.keys(imageGroups).length}/${groupCounts.size}`);
  console.log('📄 Đã cập nhật scripts/image-groups.json, CREDITS.md, scripts/missing-groups.csv và scripts/credits-input.csv.');
}

async function runDishFetchMode(batchLimit) {
  const imageGroups = await loadImageGroupsJson();
  const pendingDishes = [];
  for (const dish of DISHES) {
    if (!dish.image) {
      pendingDishes.push(dish);
    } else {
      try {
        await fs.access(path.join(ROOT_DIR, dish.image));
      } catch {
        pendingDishes.push(dish);
      }
    }
  }

  const batch = pendingDishes.slice(0, batchLimit);
  console.log(`🔍 Tìm thấy ${pendingDishes.length} món chưa có ảnh riêng. Sẽ xử lý lô ${batch.length} món...\n`);

  let dishesSource = await fs.readFile(DISHES_PATH, 'utf-8');
  const updatedDishesMap = new Map(DISHES.map(d => [d.id, { ...d }]));

  let successCount = 0;
  let failedCount = 0;

  for (let i = 0; i < batch.length; i++) {
    const dish = batch[i];
    const rootName = dish.searchKeyword || extractRootDishName(dish.name);
    const noAccentRoot = toSlug(rootName).replace(/-/g, ' ');
    const dishSlug = toSlug(dish.name);

    console.log(`[${i + 1}/${batch.length}] [${dish.id}] ${dish.name} -> tìm "${rootName}"...`);

    let candidate = null;
    try {
      candidate = await searchWikimediaCommons(rootName);
      if (!candidate && noAccentRoot !== rootName) {
        candidate = await searchWikimediaCommons(noAccentRoot);
      }
    } catch (err) {
      console.warn(`   ⚠️ Lỗi tìm kiếm API: ${err.message}`);
    }

    if (!candidate) {
      console.log(`   ❌ Không tìm thấy ảnh phù hợp -> giữ emoji ${dish.emoji}`);
      failedCount++;
      continue;
    }

    try {
      const { relativeImagePath, sizeKB, quality } = await downloadAndConvertImage(candidate, dishSlug, OUT_DIR, 'images/dishes');
      const fields = {
        image: relativeImagePath,
        imageAlt: `Ảnh món ${dish.name}`,
        imageCredit: candidate.credit,
        imageSource: candidate.descriptionUrl,
        imageLicense: candidate.license
      };

      dishesSource = updateDishInSource(dishesSource, dish.id, fields);
      updatedDishesMap.set(dish.id, { ...dish, ...fields });
      successCount++;

      console.log(`   ✅ Đã tải & nén: ${relativeImagePath} (${sizeKB} KB, q=${quality}) | ${candidate.license}`);
    } catch (err) {
      console.warn(`   ⚠️ Lỗi tải/nén ảnh: ${err.message}`);
      failedCount++;
    }
  }

  const finalDishes = Array.from(updatedDishesMap.values());
  await fs.writeFile(DISHES_PATH, dishesSource, 'utf-8');
  await writeCreditsMarkdown(finalDishes, imageGroups);
  await updateMissingGroupsAndCreditsCsv(finalDishes, imageGroups);

  // Ghi thêm missing-images.csv
  const missingLines = ['slug,ten_mon,ten_file_goi_y'];
  for (const d of finalDishes.filter(x => !x.image)) {
    const s = toSlug(d.name);
    missingLines.push(`${csvEscape(s)},${csvEscape(d.name)},${csvEscape(`${s}.jpg`)}`);
  }
  await fs.writeFile(MISSING_CSV_PATH, missingLines.join('\n') + '\n', 'utf-8');

  console.log(`\n🎉 Hoàn tất lô món! Thành công: ${successCount}/${batch.length}, Bỏ qua: ${failedCount}/${batch.length}.`);
}

async function main() {
  const limitArg = process.argv.find(a => a.startsWith('--limit='));
  const batchLimit = limitArg ? Math.max(1, parseInt(limitArg.split('=')[1], 10) || 20) : 20;
  const isGroupMode = process.argv.includes('--groups');

  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(GROUPS_DIR, { recursive: true });

  if (isGroupMode) {
    await runGroupFetchMode(batchLimit);
  } else {
    await runDishFetchMode(batchLimit);
  }
}

main().catch(err => {
  console.error('❌ Lỗi script fetch-images:', err);
  process.exit(1);
});
