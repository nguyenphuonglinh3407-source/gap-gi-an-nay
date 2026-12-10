/**
 * Module dùng chung giữa giao diện trình duyệt (js/app.js, js/fridge.js)
 * và script kiểm tra (scripts/check-images.js).
 *
 * Hàm trung tâm getDishVisual(dish, imageGroups, options) trả về cấu hình hiển thị:
 *   1. Ảnh riêng của món (dish.image && dish.imageApproved === true)
 *   2. Ảnh dùng chung theo searchKeyword (imageGroups[kw]?.imageApproved === true)
 *      - Món chay (dish.vegetarian === true) CHỈ dùng ảnh có isVegetarianImage === true
 *      - Món mặn (dish.vegetarian === false) CHỈ dùng ảnh có isVegetarianImage === false
 *   3. Thẻ dự phòng pastel kèm emoji lớn ở giữa
 */

export function getDefaultEmojiByCategory(category) {
  switch (category) {
    case 'breakfast': return '🍜';
    case 'lunch': return '🍛';
    case 'dinner': return '🍲';
    case 'hotpot': return '🫕';
    case 'drink': return '🧋';
    case 'snack': return '🍟';
    case 'party': return '🍻';
    default: return '🍽️';
  }
}

export function getCategoryPastelColor(category) {
  switch (category) {
    case 'breakfast': return '#FFE6A7';
    case 'lunch': return '#B8EBD6';
    case 'dinner': return '#D4C6F5';
    case 'hotpot': return '#FFC4A8';
    case 'drink': return '#FFB6C8';
    case 'snack': return '#FFD199';
    case 'party': return '#C6E2FF';
    default: return '#FFF6EC';
  }
}

export function getDishEmoji(dish) {
  if (dish && typeof dish.emoji === 'string' && dish.emoji.trim().length > 0) {
    return dish.emoji.trim();
  }
  return getDefaultEmojiByCategory(dish ? dish.category : '');
}

/**
 * Tìm searchKeyword phù hợp từ tên món (hữu ích cho các món AI gợi ý ở tab Tủ Lạnh Thần Kỳ)
 */
export function findSearchKeywordForRecipe(recipe, imageGroups = {}) {
  if (!recipe || !recipe.name) return '';
  if (recipe.searchKeyword) return recipe.searchKeyword;
  const lower = recipe.name.toLowerCase();
  const keys = Object.keys(imageGroups || {}).sort((a, b) => b.length - a.length);
  for (const kw of keys) {
    if (lower.includes(kw.toLowerCase())) {
      return kw;
    }
  }
  return '';
}

/**
 * Hàm duy nhất quyết định cách hiển thị biểu tượng/ảnh cho một món ăn trên toàn bộ MealMate
 */
export function getDishVisual(dish, imageGroups = {}, { showImages = true } = {}) {
  const emoji = getDishEmoji(dish);
  const pastelColor = getCategoryPastelColor(dish ? dish.category : '');

  if (!dish || !showImages) {
    return {
      type: 'emoji',
      mode: 'emoji',
      src: null,
      alt: dish ? dish.name : '',
      emoji,
      pastelColor,
      isGroupIllustration: false,
      isAI: false
    };
  }

  // Ưu tiên 1: Ảnh riêng của từng món (đã được duyệt)
  if (dish.image && dish.imageApproved === true) {
    return {
      type: 'image',
      mode: 'own',
      src: dish.image,
      alt: dish.imageAlt || dish.name,
      emoji,
      pastelColor,
      isGroupIllustration: false,
      isAI: Boolean(dish.imageCredit && dish.imageCredit.includes('AI'))
    };
  }

  // Ưu tiên 2: Ảnh dùng chung
  // - Với món chay: ưu tiên veggieImageGroup (nếu có), sau đó mới xét searchKeyword, và BẮT BUỘC isVegetarianImage === true
  // - Với món mặn: dùng searchKeyword, và BẮT BUỘC isVegetarianImage !== true
  const isVegDish = dish.vegetarian === true;
  const kw = isVegDish
    ? ((dish.veggieImageGroup || dish.searchKeyword || '').trim())
    : ((dish.searchKeyword || '').trim());
  const groupInfo = kw && imageGroups ? imageGroups[kw] : null;
  if (groupInfo && groupInfo.image && groupInfo.imageApproved === true) {
    const isVegImg = groupInfo.isVegetarianImage === true;
    const dietMatches = isVegDish ? isVegImg : !isVegImg;

    if (dietMatches) {
      return {
        type: 'image',
        mode: 'group',
        src: groupInfo.image,
        alt: groupInfo.imageAlt || `Ảnh minh họa ${dish.name}`,
        emoji,
        pastelColor,
        isGroupIllustration: true,
        isAI: Boolean(groupInfo.isAI || (groupInfo.imageCredit && groupInfo.imageCredit.includes('AI')))
      };
    }
  }

  // Ưu tiên 3: Thẻ dự phòng pastel với emoji lớn ở giữa
  return {
    type: 'emoji',
    mode: 'emoji',
    src: null,
    alt: dish.name,
    emoji,
    pastelColor,
    isGroupIllustration: false,
    isAI: false
  };
}

// Giữ alias tương thích ngược cho scripts/check-images.js
export function resolveDishMedia(dish, imageGroups = {}) {
  return getDishVisual(dish, imageGroups, { showImages: true });
}
