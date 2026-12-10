/**
 * Script kiểm tra tình trạng ảnh món ăn của MealMate theo đúng cơ chế hiển thị thực tế:
 *   Ảnh riêng (dish.image) -> Ảnh dùng chung theo searchKeyword (scripts/image-groups.json) -> Emoji
 * Dùng chung hàm resolveDishMedia từ js/media.js với giao diện trình duyệt.
 *
 * Chạy: node scripts/check-images.js
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DISHES } from '../data/dishes.js';
import { resolveDishMedia } from '../js/media.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DISHES_IMG_DIR = path.join(ROOT_DIR, 'images', 'dishes');
const GROUPS_IMG_DIR = path.join(ROOT_DIR, 'images', 'groups');
const IMAGE_GROUPS_PATH = path.join(__dirname, 'image-groups.json');
const REMOVED_TXT_PATH = path.join(__dirname, 'removed-images.txt');

async function listValidFiles(dir) {
  try {
    const entries = await fs.readdir(dir);
    return entries.filter(f => f !== '.gitkeep' && !f.startsWith('.'));
  } catch {
    return [];
  }
}

async function loadImageGroups() {
  try {
    const raw = await fs.readFile(IMAGE_GROUPS_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function main() {
  const imageGroups = await loadImageGroups();
  const dishFilesOnDisk = await listValidFiles(DISHES_IMG_DIR);
  const groupFilesOnDisk = await listValidFiles(GROUPS_IMG_DIR);

  const dishDiskSet = new Set(dishFilesOnDisk.map(f => `images/dishes/${f}`));
  const groupDiskSet = new Set(groupFilesOnDisk.map(f => `images/groups/${f}`));
  const allDiskSet = new Set([...dishDiskSet, ...groupDiskSet]);

  const ownImageDishes = [];
  const sharedImageDishes = [];
  const emojiDishes = [];

  const dishesMissingSearchKeyword = [];
  const missingFileDishes = [];
  const missingDishCredit = [];

  // Thống kê theo searchKeyword
  const keywordCounts = new Map();
  const usedGroupKeywords = new Set();
  const usedDishFiles = new Set();

  for (const dish of DISHES) {
    const kw = (dish.searchKeyword || '').trim();
    if (!kw) {
      dishesMissingSearchKeyword.push(dish);
    } else {
      keywordCounts.set(kw, (keywordCounts.get(kw) || 0) + 1);
    }

    // Dùng đúng hàm resolveDishMedia của giao diện web
    const media = resolveDishMedia(dish, imageGroups);

    if (media.mode === 'own') {
      usedDishFiles.add(media.src);
      if (allDiskSet.has(media.src)) {
        ownImageDishes.push(dish);
      } else {
        missingFileDishes.push({ dish, path: media.src, mode: 'own' });
        emojiDishes.push(dish); // Trên web khi lỗi tải ảnh sẽ tự fallback về emoji
      }
      if (!dish.imageCredit || !dish.imageLicense) {
        missingDishCredit.push(dish);
      }
    } else if (media.mode === 'group') {
      usedGroupKeywords.add(kw);
      if (allDiskSet.has(media.src)) {
        sharedImageDishes.push(dish);
      } else {
        missingFileDishes.push({ dish, path: media.src, mode: 'group' });
        emojiDishes.push(dish);
      }
    } else {
      emojiDishes.push(dish);
    }
  }

  // Thống kê loại món (searchKeyword) đã có ảnh vs chưa có ảnh
  const totalKeywordTypes = keywordCounts.size;
  const keywordsWithImage = [];
  const keywordsWithoutImage = [];

  for (const [kw, count] of keywordCounts.entries()) {
    const gInfo = imageGroups[kw];
    if (gInfo && gInfo.image && gInfo.imageApproved === true && allDiskSet.has(gInfo.image)) {
      keywordsWithImage.push([kw, count]);
    } else {
      keywordsWithoutImage.push([kw, count]);
    }
  }

  keywordsWithoutImage.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  // Đọc danh sách file đã gỡ có chủ đích trong scripts/removed-images.txt (không xóa file)
  let removedText = '';
  try {
    removedText = await fs.readFile(REMOVED_TXT_PATH, 'utf-8');
  } catch {
    removedText = '';
  }

  // Kiểm tra file ảnh thừa trong images/groups/ và images/dishes/
  const activeGroupImagePaths = new Set();
  for (const d of DISHES) {
    const gKey = d.vegetarian ? (d.veggieImageGroup || d.searchKeyword) : d.searchKeyword;
    if (gKey && imageGroups[gKey]?.image) {
      activeGroupImagePaths.add(imageGroups[gKey].image);
    }
  }
  const unusedGroupFiles = groupFilesOnDisk
    .map(f => `images/groups/${f}`)
    .filter(p => !activeGroupImagePaths.has(p) && !removedText.includes(p));

  const unusedDishFiles = dishFilesOnDisk
    .map(f => `images/dishes/${f}`)
    .filter(p => !usedDishFiles.has(p) && !removedText.includes(p));

  // Kiểm tra nguồn ảnh trong image-groups.json
  const missingGroupCredits = [];
  for (const [kw, info] of Object.entries(imageGroups)) {
    if (!info || !info.image) continue;
    if (!info.imageCredit || !info.imageLicense) {
      missingGroupCredits.push({ kw, image: info.image, info });
    }
  }

  const totalDishes = DISHES.length;
  const totalShowingImage = ownImageDishes.length + sharedImageDishes.length;
  const percentShowingImage = totalDishes > 0
    ? ((totalShowingImage / totalDishes) * 100).toFixed(1)
    : '0.0';

  console.log('=== BÁO CÁO KIỂM TRA ẢNH MEALMATE (KHỚP GIAO DIỆN WEB) ===\n');
  console.log(`1. Tổng số món:                              ${totalDishes}`);
  console.log(`2. Số món có ảnh riêng:                      ${ownImageDishes.length}`);
  console.log(`3. Số món được phủ bởi ảnh dùng chung:       ${sharedImageDishes.length}`);
  console.log(`4. Số món thực sự hiển thị ảnh trên web:     ${totalShowingImage}/${totalDishes} (${percentShowingImage}%)`);
  console.log(`5. Số món còn dùng emoji:                    ${emojiDishes.length}`);
  console.log(`6. Số loại món (searchKeyword) đã có ảnh:    ${keywordsWithImage.length}/${totalKeywordTypes}`);

  console.log(`\n--- Danh sách ${keywordsWithoutImage.length} loại món chưa có ảnh (xếp theo số món giảm dần) ---`);
  if (keywordsWithoutImage.length === 0) {
    console.log('  🎉 Tất cả các loại món đều đã có ảnh!');
  } else {
    keywordsWithoutImage.forEach(([kw, count], idx) => {
      console.log(`  ${String(idx + 1).padStart(2, ' ')}. ${kw} (${count} món)`);
    });
  }

  console.log('\n=== 7. CẢNH BÁO KIỂM TRA ===');
  const totalWarnings =
    dishesMissingSearchKeyword.length +
    unusedGroupFiles.length +
    unusedDishFiles.length +
    missingDishCredit.length +
    missingGroupCredits.length +
    missingFileDishes.length;

  console.log(`- Món chưa có searchKeyword:                         ${dishesMissingSearchKeyword.length}`);
  if (dishesMissingSearchKeyword.length > 0) {
    dishesMissingSearchKeyword.forEach(d => console.log(`    ⚠️ [${d.id}] ${d.name}`));
  }

  console.log(`- File ảnh trong images/groups/ không loại nào dùng: ${unusedGroupFiles.length}`);
  if (unusedGroupFiles.length > 0) {
    unusedGroupFiles.forEach(p => console.log(`    🗑️ ${p}`));
  }

  if (unusedDishFiles.length > 0) {
    console.log(`- File ảnh trong images/dishes/ không món nào dùng:  ${unusedDishFiles.length}`);
    unusedDishFiles.forEach(p => console.log(`    🗑️ ${p}`));
  }

  console.log(`- Ảnh thiếu thông tin nguồn (credit/license):        ${missingDishCredit.length + missingGroupCredits.length}`);
  if (missingDishCredit.length > 0) {
    missingDishCredit.forEach(d => console.log(`    ⚠️ Món [${d.id}] ${d.name} (${d.image})`));
  }
  if (missingGroupCredits.length > 0) {
    missingGroupCredits.forEach(g => console.log(`    ⚠️ Nhóm "${g.kw}" (${g.image})`));
  }

  if (missingFileDishes.length > 0) {
    console.log(`- Ảnh được khai báo nhưng thiếu file trên đĩa:       ${missingFileDishes.length}`);
    missingFileDishes.forEach(m => console.log(`    ❌ [${m.dish.id}] ${m.dish.name} -> ${m.path}`));
  }

  if (totalWarnings === 0) {
    console.log('✅ Không phát hiện cảnh báo nào! Dữ liệu và file ảnh hoàn toàn sạch.');
  }
}

main().catch(err => {
  console.error('❌ Lỗi khi kiểm tra ảnh:', err);
  process.exit(1);
});
