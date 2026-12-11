/**
 * MealMate - Ứng dụng gợi ý món ăn ngẫu nhiên theo ngân sách
 * File: js/app.js - Điều phối logic giao diện, hiệu ứng máy gắp và tương tác
 */

import { DISHES, getFilteredDishes } from '../data/dishes.js';
import { rollGacha, getRarityByPrice } from './gacha.js';
import { getHistory, addHistoryItem, clearHistory } from './storage.js';
import { initFridge } from './fridge.js';
import { getDishVisual, getDishEmoji, getCategoryPastelColor } from './media.js';

// ============================================================================
// 1. TRẠNG THÁI ỨNG DỤNG (APP STATE)
// ============================================================================
const SHOW_DISH_IMAGES = true;
const USER_AREA_STORAGE_KEY = 'mealmate_user_area';
const USER_DIET_STORAGE_KEY = 'mealmate_diet_filter';

const state = {
  selectedCategory: 'all',     // 'all' | 'breakfast' | 'lunch' | 'dinner' | 'hotpot' | 'drink' | 'snack' | 'party'
  maxBudget: 999999,          // Ngân sách tối đa (VND)
  diet: localStorage.getItem(USER_DIET_STORAGE_KEY) || 'all', // 'all' | 'veg' | 'meat'
  isClawing: false,           // Đang trong tiến trình gắp (khóa nút)
  isLocating: false,          // Đang trong tiến trình định vị GPS
  activeTab: 'machine',       // 'machine' | 'catalog'
  currentPrize: null,         // Món vừa gắp trúng
  imageGroups: {}             // Ánh xạ searchKeyword -> ảnh dùng chung từ scripts/image-groups.json
};

// ============================================================================
// 2. KHỞI TẠO DOM ELEMENTS
// ============================================================================
const dom = {
  // Tabs điều hướng
  navMachine: document.getElementById('nav-machine'),
  navCatalog: document.getElementById('nav-catalog'),
  navFridge: document.getElementById('nav-fridge'),
  machineView: document.getElementById('machine-view'),
  catalogView: document.getElementById('catalog-view'),
  fridgeView: document.getElementById('fridge-view'),
  totalDishesBadge: document.getElementById('total-dishes-badge'),

  // Bộ lọc bên máy gắp
  chips: document.querySelectorAll('.chip'),
  presetBtns: document.querySelectorAll('.preset-btn'),
  budgetSlider: document.getElementById('budget-slider'),
  budgetDisplay: document.getElementById('budget-display'),
  machineDietBtns: document.querySelectorAll('#machine-diet-selector .diet-btn'),
  matchingCount: document.getElementById('matching-count'),

  // Các bộ phận máy gắp
  clawMachine: document.getElementById('claw-machine'),
  clawAssembly: document.getElementById('claw-assembly'),
  clawCable: document.getElementById('claw-cable'),
  clawHeldItem: document.getElementById('claw-held-item'),
  plushiePit: document.getElementById('plushie-pit'),
  machineJoystick: document.getElementById('machine-joystick'),
  btnClaw: document.getElementById('btn-claw'),
  clawMatchStatus: document.getElementById('claw-match-status'),
  prizeChuteDoor: document.getElementById('prize-chute-door'),

  // Lịch sử
  historyContainer: document.getElementById('history-container'),
  btnClearHistory: document.getElementById('btn-clear-history'),

  // Kho món
  dishGrid: document.getElementById('dish-grid'),
  catFilterBtns: document.querySelectorAll('.cat-filter-btn'),
  catalogDietBtns: document.querySelectorAll('#catalog-diet-selector .diet-btn'),
  catalogSearchInput: document.getElementById('catalog-search-input'),
  catalogCountBadge: document.getElementById('catalog-count-badge'),

  // Modal kết quả
  resultModal: document.getElementById('result-modal'),
  modalBackdrop: document.getElementById('modal-backdrop'),
  btnModalClose: document.getElementById('btn-modal-close'),
  capsuleTop: document.getElementById('capsule-top'),
  capsuleBottom: document.getElementById('capsule-bottom'),
  modalRarityBadge: document.getElementById('modal-rarity-badge'),
  modalRarityIcon: document.getElementById('modal-rarity-icon'),
  modalRarityName: document.getElementById('modal-rarity-name'),
  modalRarityStars: document.getElementById('modal-rarity-stars'),
  modalDishEmoji: document.getElementById('modal-dish-emoji'),
  modalDishImg: document.getElementById('modal-dish-img'),
  modalAvatarCircle: document.getElementById('modal-avatar-circle'),
  modalIllustrationTag: document.getElementById('modal-illustration-tag'),
  modalDishName: document.getElementById('modal-dish-name'),
  modalDishPrice: document.getElementById('modal-dish-price'),
  modalDishGroup: document.getElementById('modal-dish-group'),
  modalDishCategory: document.getElementById('modal-dish-category'),
  modalDishVeg: document.getElementById('modal-dish-veg'),
  modalDishComment: document.getElementById('modal-dish-comment'),
  btnFindMaps: document.getElementById('btn-find-maps'),
  mapsSearchPreview: document.getElementById('maps-search-preview'),
  manualLocationBox: document.getElementById('manual-location-box'),
  manualLocationMsg: document.getElementById('manual-location-msg'),
  manualLocationGuide: document.getElementById('manual-location-guide'),
  manualLocationForm: document.getElementById('manual-location-form'),
  manualLocationInput: document.getElementById('manual-location-input'),
  btnRegrap: document.getElementById('btn-regrap'),

  // Mục Nguồn ảnh
  imageCreditsSection: document.getElementById('image-credits-section'),
  imageCreditsList: document.getElementById('image-credits-list')
};

// ============================================================================
// 3. HÀM TIỆN ÍCH
// ============================================================================

/**
 * Thoát ký tự HTML đặc biệt để tránh lỗi render thuộc tính
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Định dạng số tiền VND (Ví dụ: 50.000 đ)
 */
function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
}

/**
 * Lấy tên tiếng Việt của danh mục món ăn
 */
function getCategoryLabel(category) {
  switch (category) {
    case 'breakfast': return 'Ăn sáng';
    case 'lunch': return 'Ăn trưa';
    case 'dinner': return 'Ăn tối';
    case 'hotpot': return 'Lẩu';
    case 'drink': return 'Đồ uống';
    case 'snack': return 'Ăn vặt';
    case 'party': return 'Món nhậu';
    default: return 'Khác';
  }
}

/**
 * Phân giải ảnh hiển thị bằng hàm dùng chung getDishVisual từ js/media.js:
 * 1. Ảnh riêng của món (dish.image && imageApproved === true)
 * 2. Ảnh dùng chung theo nhóm searchKeyword (tuân thủ quy tắc chay/mặn)
 * 3. null -> Hiển thị emoji tròn
 */
function resolveDishMedia(dish) {
  return getDishVisual(dish, state.imageGroups, { showImages: SHOW_DISH_IMAGES });
}

/**
 * Kiểm tra xem người dùng có bật chế độ giảm chuyển động không
 */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Tạo một khoảng thời gian chờ (delay)
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Lấy từ khóa tìm quán trên Google Maps cho món ăn:
 * - Ưu tiên mapsKeyword trong data/dishes.js (tách biệt hoàn toàn với nhóm ảnh)
 * - Nếu chưa có mapsKeyword thì rút gọn tối đa 3 từ đầu của tên món
 */
function getDishKeyword(dish) {
  if (!dish) return '';
  if (dish.mapsKeyword && dish.mapsKeyword.trim()) {
    return dish.mapsKeyword.trim();
  }
  return (dish.name || '').trim().split(/\s+/).slice(0, 3).join(' ');
}

/**
 * Xây dựng chuỗi từ khóa tìm kiếm món ăn trên Google Maps:
 * - Có khu vực thủ công: "<searchKeyword> <khu vực>"
 * - Có tọa độ GPS / tìm mặc định: "quán <searchKeyword>" (món lẩu dùng "quán lẩu ...")
 */
function buildDishSearchQuery(dish, area = '') {
  if (!dish) return '';
  const keyword = getDishKeyword(dish);

  // Khi người dùng nhập khu vực thủ công (không có tọa độ)
  if (area && area.trim()) {
    return `${keyword} ${area.trim()}`;
  }

  // Khi tìm quán gần tôi / theo tọa độ GPS
  if (dish.category === 'hotpot') {
    const lowerKw = keyword.toLowerCase();
    return lowerKw.startsWith('lẩu') ? `quán ${keyword}` : `quán lẩu ${keyword}`;
  }

  return `quán ${keyword}`;
}

/**
 * Mở Google Maps theo tọa độ GPS chính xác (15z) hoặc theo khu vực thủ công
 */
function openGoogleMaps(dish, coords = null, area = null) {
  if (!dish) return;
  const query = buildDishSearchQuery(dish, area);
  let mapsUrl = '';

  if (coords && coords.latitude && coords.longitude) {
    // Tìm tại đúng tọa độ GPS của người dùng với zoom 15z
    mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${coords.latitude},${coords.longitude},15z`;
  } else if (area && area.trim()) {
    // Tìm theo khu vực người dùng nhập tay: "<searchKeyword> <khu vực>"
    mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  } else {
    // Dự phòng tìm gần tôi
    mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query + ' gần tôi')}`;
  }

  window.open(mapsUrl, '_blank', 'noopener,noreferrer');
}

// ============================================================================
// 4. KHỞI TẠO VÀ LẮNG NGHE SỰ KIỆN
// ============================================================================
function init() {
  // Cập nhật tổng số món
  dom.totalDishesBadge.textContent = DISHES.length;

  // Điền các bóng thú bông ngẫu nhiên vào đáy buồng kính
  populatePlushiePit();

  // Đồng bộ giao diện bộ chọn chế độ ăn ban đầu
  syncDietSelectorUI(state.diet);

  // Cập nhật số lượng món khớp bộ lọc ban đầu
  updateFilterState();

  // Hiển thị lịch sử từ localStorage
  renderHistory();

  // Khởi tạo danh sách kho món
  renderCatalog();
  updateCatalogButtonCounts();

  // Hiển thị mục Nguồn ảnh ở cuối trang (tự ẩn khi SHOW_DISH_IMAGES = false)
  renderImageCredits();

  // Tải bảng ánh xạ ảnh dùng chung theo nhóm chỉ khi bật hiển thị ảnh
  if (SHOW_DISH_IMAGES) {
    loadImageGroups();
  }

  // Khởi tạo tính năng Tủ Lạnh Thần Kỳ AI
  initFridge();

  // Đăng ký các sự kiện tương tác
  bindEvents();
}

/**
 * Tải ánh xạ ảnh dùng chung theo nhóm từ scripts/image-groups.json
 */
async function loadImageGroups() {
  try {
    const res = await fetch('scripts/image-groups.json');
    if (!res.ok) return;
    const data = await res.json();
    if (data && typeof data === 'object') {
      state.imageGroups = data;
      window.__MEALMATE_IMAGE_GROUPS__ = data;
      populatePlushiePit();
      renderHistory();
      renderCatalog();
      renderImageCredits();
    }
  } catch (err) {
    console.warn('Không tải được scripts/image-groups.json:', err);
  }
}

/**
 * Đồng bộ trạng thái active của các nút chọn chế độ ăn ở cả 2 tab
 */
function syncDietSelectorUI(dietValue) {
  const allDietBtns = [...dom.machineDietBtns, ...dom.catalogDietBtns];
  allDietBtns.forEach(btn => {
    const isCurrent = btn.dataset.diet === dietValue;
    btn.classList.toggle('active', isCurrent);
    btn.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
  });
}

/**
 * Thiết lập chế độ ăn, lưu vào localStorage và cập nhật mọi bộ lọc
 */
function setDietFilter(dietValue) {
  state.diet = dietValue;
  localStorage.setItem(USER_DIET_STORAGE_KEY, dietValue);
  syncDietSelectorUI(dietValue);
  updateFilterState();
  renderCatalog();
}

/**
 * Điền các quả bóng thú bông trang trí vào đáy buồng máy gắp (dùng getDishVisual)
 */
function populatePlushiePit() {
  dom.plushiePit.innerHTML = '';
  const sampleDishes = DISHES.slice(0, 20);
  const pastelColors = ['#FFB6C8', '#B8EBD6', '#FFE6A7', '#D4C6F5', '#FFD199', '#ffffff'];

  sampleDishes.forEach((dish, idx) => {
    const ball = document.createElement('div');
    ball.className = 'plushie-ball';
    ball.title = dish.name;
    const color = pastelColors[idx % pastelColors.length];
    ball.style.backgroundColor = color;
    ball.style.animationDelay = `${(idx * 0.15) % 2}s`;

    const visual = resolveDishMedia(dish);
    if (visual.type === 'image' && visual.src) {
      const img = document.createElement('img');
      img.className = 'plushie-ball-img';
      img.src = visual.src;
      img.alt = visual.alt;
      img.width = 52;
      img.height = 52;
      img.loading = 'lazy';
      img.onerror = () => {
        ball.textContent = visual.emoji;
      };
      ball.appendChild(img);
    } else {
      ball.textContent = visual.emoji;
    }

    dom.plushiePit.appendChild(ball);
  });
}

/**
 * Lắng nghe toàn bộ sự kiện từ người dùng
 */
function bindEvents() {
  // Chuyển tab giữa Máy Gắp, Kho Món và Tủ Lạnh Thần Kỳ
  dom.navMachine.addEventListener('click', () => switchTab('machine'));
  dom.navCatalog.addEventListener('click', () => switchTab('catalog'));
  dom.navFridge.addEventListener('click', () => switchTab('fridge'));

  // Chọn loại món ăn (Chips)
  dom.chips.forEach(chip => {
    chip.addEventListener('click', () => {
      dom.chips.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-checked', 'true');
      state.selectedCategory = chip.dataset.category;
      updateFilterState();
    });
  });

  // Chọn nhanh mức ngân sách (Preset buttons)
  dom.presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dom.presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const budget = parseInt(btn.dataset.budget, 10);
      state.maxBudget = budget;
      dom.budgetSlider.value = Math.min(budget, 250000);
      updateBudgetDisplay();
      updateFilterState();
    });
  });

  // Kéo thanh trượt ngân sách
  dom.budgetSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    // Nếu kéo lên kịch kim 250k thì coi như không giới hạn
    state.maxBudget = val >= 250000 ? 999999 : val;

    // Bỏ active ở preset buttons nếu giá trị tự do
    dom.presetBtns.forEach(b => {
      const bVal = parseInt(b.dataset.budget, 10);
      b.classList.toggle('active', bVal === state.maxBudget);
    });

    updateBudgetDisplay();
    updateFilterState();
  });

  // Lắng nghe bộ chọn 3 trạng thái chế độ ăn (Máy Gắp & Kho Món)
  dom.machineDietBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setDietFilter(btn.dataset.diet);
    });
  });

  dom.catalogDietBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setDietFilter(btn.dataset.diet);
    });
  });

  // Nút GẮP! to bự
  dom.btnClaw.addEventListener('click', handleStartClaw);

  // Phím tắt bàn phím: Phím Space để Gắp, Phím Escape để đóng modal
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !state.isClawing && dom.resultModal.style.display !== 'flex') {
      // Tránh cuộn trang khi nhấn Space
      if (document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        handleStartClaw();
      }
    }
    if (e.key === 'Escape' && dom.resultModal.style.display === 'flex') {
      closeModal();
    }
  });

  // Đóng modal
  dom.btnModalClose.addEventListener('click', closeModal);
  dom.modalBackdrop.addEventListener('click', closeModal);

  // Nút gắp lại trên modal
  dom.btnRegrap.addEventListener('click', () => {
    closeModal();
    setTimeout(() => {
      handleStartClaw();
    }, 300);
  });

  // Nút tìm quán gần tôi trên Google Maps (Geolocation)
  dom.btnFindMaps.addEventListener('click', handleFindMapsClick);

  // Form nhập khu vực thủ công khi từ chối quyền hoặc lỗi GPS
  dom.manualLocationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const dish = state.currentPrize;
    if (!dish) return;

    const area = dom.manualLocationInput.value.trim();
    if (area) {
      // Nhớ khu vực người dùng đã nhập vào localStorage để lần sau khỏi nhập lại (KHÔNG lưu tọa độ GPS)
      localStorage.setItem(USER_AREA_STORAGE_KEY, area);
      openGoogleMaps(dish, null, area);
    } else {
      openGoogleMaps(dish, null, null);
    }
  });

  // Xóa lịch sử
  dom.btnClearHistory.addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn xóa sạch lịch sử các lần gắp vừa rồi không? 🧹')) {
      clearHistory();
      renderHistory();
    }
  });

  // Bộ lọc bên Kho Món
  dom.catFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dom.catFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog();
    });
  });

  // Tìm kiếm trong Kho Món
  dom.catalogSearchInput.addEventListener('input', () => {
    renderCatalog();
  });
}

/**
 * Chuyển tab giữa Máy gắp, Kho món và Tủ lạnh thần kỳ
 */
function switchTab(tabName) {
  state.activeTab = tabName;
  // Reset trạng thái các nút tab
  dom.navMachine.classList.remove('active');
  dom.navMachine.setAttribute('aria-selected', 'false');
  dom.navCatalog.classList.remove('active');
  dom.navCatalog.setAttribute('aria-selected', 'false');
  dom.navFridge.classList.remove('active');
  dom.navFridge.setAttribute('aria-selected', 'false');

  // Ẩn tất cả các view
  dom.machineView.style.display = 'none';
  dom.catalogView.style.display = 'none';
  dom.fridgeView.style.display = 'none';

  if (tabName === 'machine') {
    dom.navMachine.classList.add('active');
    dom.navMachine.setAttribute('aria-selected', 'true');
    dom.machineView.style.display = 'grid';
  } else if (tabName === 'catalog') {
    dom.navCatalog.classList.add('active');
    dom.navCatalog.setAttribute('aria-selected', 'true');
    dom.catalogView.style.display = 'block';
    renderCatalog();
  } else if (tabName === 'fridge') {
    dom.navFridge.classList.add('active');
    dom.navFridge.setAttribute('aria-selected', 'true');
    dom.fridgeView.style.display = 'flex';
  }
}

/**
 * Cập nhật hiển thị nhãn ngân sách
 */
function updateBudgetDisplay() {
  if (state.maxBudget >= 999999) {
    dom.budgetDisplay.textContent = '200k+ (Không giới hạn)';
  } else {
    dom.budgetDisplay.textContent = `≤ ${formatVND(state.maxBudget)}`;
  }
}

/**
 * Cập nhật trạng thái bộ lọc và đếm số món có sẵn trong thời gian thực
 */
function updateFilterState() {
  const availableDishes = getFilteredDishes({
    category: state.selectedCategory,
    maxBudget: state.maxBudget,
    diet: state.diet
  });

  const count = availableDishes.length;
  const poolStatusEl = document.querySelector('.pool-status');
  const catName = getCategoryLabel(state.selectedCategory);
  const dietText = state.diet === 'veg' ? ' chay' : (state.diet === 'meat' ? ' mặn' : '');

  if (count === 0) {
    dom.btnClaw.disabled = true;
    if (dom.clawMatchStatus) {
      dom.clawMatchStatus.textContent = 'Ối giời! Không có món nào phù hợp bộ lọc rồi! Nới ví hoặc đổi chế độ ăn tí nha 💸';
      dom.clawMatchStatus.className = 'action-subtext subtext-empty';
    }
    if (poolStatusEl) {
      poolStatusEl.innerHTML = `
        <span class="pool-icon" aria-hidden="true">💸</span>
        Ối giời! Ví hơi thắt lưng buộc bụng rồi! Không có món ${catName !== 'Khác' ? catName : ''}${dietText} nào dưới ${formatVND(state.maxBudget)} đâu bạn ơi! Hãy tăng ngân sách tí nha! 🥺
      `;
      poolStatusEl.style.backgroundColor = '#ffdcd7';
      poolStatusEl.style.color = '#8b2b1d';
    }
  } else if (count === 1) {
    dom.btnClaw.disabled = false;
    if (dom.clawMatchStatus) {
      dom.clawMatchStatus.textContent = 'Có 1 món duy nhất phù hợp! Cân nhắc nới bộ lọc để có thêm bất ngờ nhé 🎲';
      dom.clawMatchStatus.className = 'action-subtext subtext-single';
    }
    if (poolStatusEl) {
      poolStatusEl.innerHTML = `
        <span class="pool-icon" aria-hidden="true">🎯</span>
        Chỉ còn đúng <strong id="matching-count">1</strong> món phù hợp! Cân nhắc nới bộ lọc nếu bạn muốn máy gắp nhiều bất ngờ hơn nha!
      `;
      dom.matchingCount = document.getElementById('matching-count');
      poolStatusEl.style.backgroundColor = '#fff4ce';
      poolStatusEl.style.color = '#7a5a15';
    }
  } else {
    dom.btnClaw.disabled = false;
    if (dom.clawMatchStatus) {
      dom.clawMatchStatus.textContent = `Có ${count} món phù hợp với bộ lọc của bạn`;
      dom.clawMatchStatus.className = 'action-subtext';
    }
    if (poolStatusEl) {
      poolStatusEl.innerHTML = `
        <span class="pool-icon" aria-hidden="true">🎲</span>
        Đang có <strong id="matching-count">${count}</strong> món trong máy gắp sẵn sàng phục vụ bạn!
      `;
      dom.matchingCount = document.getElementById('matching-count');
      poolStatusEl.style.backgroundColor = 'var(--lavender-purple)';
      poolStatusEl.style.color = 'var(--lavender-dark)';
    }
  }
}

// ============================================================================
// 5. HIỆU ỨNG VÀ LOGIC MÁY GẮP (CLAW ANIMATION)
// ============================================================================

/**
 * Bắt đầu tiến trình gắp món:
 * - Cần di chuyển sang phải/trái
 * - Cố tình gắp trượt 1-2 lần kèm rung lắc
 * - Gắp trúng và kéo món lên
 * - Thả món vào lỗ xả quà
 * - Bật bung viên nang phần thưởng
 */
async function handleStartClaw() {
  if (state.isClawing) return;

  const dishPool = getFilteredDishes({
    category: state.selectedCategory,
    maxBudget: state.maxBudget,
    diet: state.diet
  });

  if (dishPool.length === 0) {
    alert('Không tìm thấy món nào phù hợp với bộ lọc hiện tại! Bạn hãy nới lỏng ngân sách hoặc đổi chế độ ăn nhé! 🥺');
    return;
  }

  // Chọn ra món trúng thưởng theo trọng số độ hiếm
  const chosenDish = rollGacha(dishPool);
  state.currentPrize = chosenDish;

  // Khóa nút gắp & kích hoạt hiệu ứng joystick
  state.isClawing = true;
  dom.btnClaw.disabled = true;
  dom.btnClaw.classList.add('pressed');
  dom.machineJoystick.classList.add('wiggle');

  // Nếu người dùng chọn prefers-reduced-motion, bỏ qua hoạt ảnh dài
  if (prefersReducedMotion()) {
    await sleep(250);
    finishClawAction(chosenDish);
    return;
  }

  const claw = dom.clawAssembly;
  const cable = dom.clawCable;
  const heldItem = dom.clawHeldItem;
  const heldEmoji = heldItem.querySelector('.held-emoji');

  heldItem.style.display = 'none';
  claw.classList.remove('claw-closed');

  try {
    // --- BƯỚC 1: Càng di chuyển ngang sang vị trí ngẫu nhiên 1 ---
    claw.style.left = '75%';
    await sleep(600);

    // --- BƯỚC 2: Thử gắp lần 1 nhưng trượt (hài hước) ---
    cable.style.height = '180px';
    await sleep(650);

    // Kẹp vào nhưng trượt
    claw.classList.add('claw-closed');
    await sleep(250);
    claw.classList.remove('claw-closed');
    // Rung lắc thất vọng
    claw.style.transform = 'translateX(-50%) rotate(10deg)';
    await sleep(150);
    claw.style.transform = 'translateX(-50%) rotate(-10deg)';
    await sleep(150);
    claw.style.transform = 'translateX(-50%) rotate(0deg)';

    // Rút càng lên vị trí ban đầu
    cable.style.height = '45px';
    await sleep(600);

    // --- BƯỚC 3: Càng di chuyển sang vị trí mục tiêu thực sự ---
    claw.style.left = '42%';
    await sleep(600);

    // Hạ càng sâu xuống đáy
    cable.style.height = '230px';
    await sleep(700);

    // Kẹp chặt món ăn! (hiển thị ảnh thu nhỏ bo tròn hoặc emoji bằng getDishVisual)
    claw.classList.add('claw-closed');
    const heldVisual = resolveDishMedia(chosenDish);
    if (heldVisual.type === 'image' && heldVisual.src) {
      heldEmoji.innerHTML = `<img class="claw-held-img" src="${escapeHtml(heldVisual.src)}" alt="${escapeHtml(heldVisual.alt)}" width="52" height="52" onerror="this.parentElement.textContent='${escapeHtml(heldVisual.emoji)}'">`;
    } else {
      heldEmoji.textContent = heldVisual.emoji;
    }
    heldItem.style.display = 'flex';
    await sleep(350);

    // --- BƯỚC 4: Kéo món ăn lên trần máy ---
    cable.style.height = '45px';
    await sleep(750);

    // --- BƯỚC 5: Di chuyển càng về bên trái ngay phía trên lỗ xả quà (chute) ---
    claw.style.left = '65px';
    await sleep(750);

    // --- BƯỚC 6: Nhả càng, thả rơi món vào lỗ xả ---
    claw.classList.remove('claw-closed');
    heldItem.style.transition = 'transform 0.4s ease-in, opacity 0.3s ease-in';
    heldItem.style.transform = 'translateY(160px) scale(0.6)';
    heldItem.style.opacity = '0';
    await sleep(400);

    // Khay nhận đồ phía dưới phát sáng
    dom.prizeChuteDoor.classList.add('open-glow');
    await sleep(350);

    // --- BƯỚC 7: Mở Modal kết quả viên nang ---
    finishClawAction(chosenDish);

  } catch (err) {
    console.error('Lỗi hiệu ứng máy gắp:', err);
    finishClawAction(chosenDish);
  } finally {
    // Reset lại vị trí càng sau khi hoàn thành
    setTimeout(() => {
      claw.style.left = '50%';
      claw.style.transform = 'translateX(-50%)';
      cable.style.height = '45px';
      heldItem.style.display = 'none';
      heldItem.style.transform = '';
      heldItem.style.opacity = '1';
      dom.prizeChuteDoor.classList.remove('open-glow');
    }, 800);
  }
}

/**
 * Hoàn tất gắp món: hiện Modal kết quả, lưu lịch sử, mở khóa nút
 */
function finishClawAction(dish) {
  state.isClawing = false;
  dom.btnClaw.disabled = false;
  dom.btnClaw.classList.remove('pressed');
  dom.machineJoystick.classList.remove('wiggle');

  // Lưu vào lịch sử LocalStorage
  addHistoryItem(dish);
  renderHistory();

  // Hiển thị Modal viên nang bung mở
  showResultModal(dish);
}

// ============================================================================
// 6. MODAL KẾT QUẢ VIÊN NANG (CAPSULE OPENING)
// ============================================================================

/**
 * Hiển thị kết quả món ăn trong viên nang bung mở
 */
function showResultModal(dish) {
  const rarity = dish.rarity || getRarityByPrice(dish.price);

  // Áp dụng màu độ hiếm cho viên nang
  dom.capsuleTop.style.background = `linear-gradient(180deg, ${rarity.capsuleColor} 0%, ${rarity.bgColor} 100%)`;
  dom.modalRarityBadge.style.backgroundColor = rarity.bgColor;
  dom.modalRarityBadge.style.color = rarity.textColor;
  dom.modalRarityIcon.textContent = rarity.icon;
  dom.modalRarityName.textContent = rarity.name;
  dom.modalRarityStars.textContent = rarity.stars;

  // Chi tiết món ăn (Nếu SHOW_DISH_IMAGES = false hoặc chưa có ảnh duyệt -> hiện emoji lớn ở giữa ô pastel)
  const safeEmoji = getDishEmoji(dish);
  dom.modalDishEmoji.textContent = safeEmoji;
  const pastelBg = getCategoryPastelColor(dish.category);

  if (!SHOW_DISH_IMAGES) {
    if (dom.modalAvatarCircle) {
      dom.modalAvatarCircle.style.backgroundColor = 'var(--butter-yellow)';
    }
    if (dom.modalDishImg) {
      dom.modalDishImg.style.display = 'none';
      dom.modalDishImg.removeAttribute('src');
    }
    dom.modalDishEmoji.style.display = 'inline-block';
    if (dom.modalIllustrationTag) dom.modalIllustrationTag.style.display = 'none';
  } else {
    const media = resolveDishMedia(dish);
    if (dom.modalAvatarCircle) {
      dom.modalAvatarCircle.style.backgroundColor = pastelBg;
    }

    if (media.src && dom.modalDishImg) {
      dom.modalDishImg.onerror = () => {
        dom.modalDishImg.style.display = 'none';
        dom.modalDishEmoji.style.display = 'inline-block';
        if (dom.modalIllustrationTag) dom.modalIllustrationTag.style.display = 'none';
      };
      dom.modalDishImg.src = media.src;
      dom.modalDishImg.alt = media.alt;
      dom.modalDishImg.style.display = 'block';
      dom.modalDishEmoji.style.display = 'none';
      if (dom.modalIllustrationTag) {
        if (media.isAI) {
          dom.modalIllustrationTag.textContent = 'Ảnh AI';
          dom.modalIllustrationTag.style.display = 'inline-block';
        } else if (media.isGroupIllustration) {
          dom.modalIllustrationTag.textContent = 'Ảnh minh họa';
          dom.modalIllustrationTag.style.display = 'inline-block';
        } else {
          dom.modalIllustrationTag.style.display = 'none';
        }
      }
    } else {
      if (dom.modalAvatarCircle) {
        dom.modalAvatarCircle.style.backgroundColor = pastelBg;
      }
      if (dom.modalDishImg) {
        dom.modalDishImg.style.display = 'none';
        dom.modalDishImg.removeAttribute('src');
      }
      dom.modalDishEmoji.style.display = 'inline-block';
      if (dom.modalIllustrationTag) dom.modalIllustrationTag.style.display = 'none';
    }
  }
  dom.modalDishName.textContent = dish.name;
  
  const isHotpot = dish.category === 'hotpot';
  dom.modalDishPrice.textContent = isHotpot ? `${formatVND(dish.price)} / người` : formatVND(dish.price);
  if (dom.modalDishGroup) {
    dom.modalDishGroup.style.display = isHotpot ? 'inline-block' : 'none';
  }
  dom.modalDishCategory.textContent = getCategoryLabel(dish.category);

  // Hiển thị huy hiệu chay nếu có
  if (dish.vegetarian) {
    dom.modalDishVeg.style.display = 'inline-block';
  } else {
    dom.modalDishVeg.style.display = 'none';
  }

  // Câu bình luận hài hước
  dom.modalDishComment.textContent = `"${dish.comment}"`;

  // Đặt lại trạng thái nút tìm quán, hiển thị từ khóa đang tìm và ẩn hộp nhập thủ công
  state.isLocating = false;
  dom.btnFindMaps.disabled = false;
  dom.btnFindMaps.innerHTML = '<span class="icon" aria-hidden="true">📍</span> Tìm quán gần tôi trên Google Maps';
  if (dom.mapsSearchPreview) {
    dom.mapsSearchPreview.textContent = `Đang tìm: ${buildDishSearchQuery(dish)}`;
  }
  dom.manualLocationBox.style.display = 'none';
  dom.manualLocationInput.value = localStorage.getItem(USER_AREA_STORAGE_KEY) || '';

  // Bật modal
  dom.resultModal.style.display = 'flex';
  dom.btnFindMaps.focus();
}

/**
 * Xử lý khi người dùng bấm nút "Tìm quán gần tôi trên Google Maps"
 */
function handleFindMapsClick() {
  const dish = state.currentPrize;
  if (!dish || state.isLocating) return;

  state.isLocating = true;
  dom.btnFindMaps.disabled = true;
  dom.btnFindMaps.innerHTML = '<span class="icon" aria-hidden="true">📡</span> Đang định vị...';
  dom.manualLocationBox.style.display = 'none';

  function resetButton() {
    state.isLocating = false;
    dom.btnFindMaps.disabled = false;
    dom.btnFindMaps.innerHTML = '<span class="icon" aria-hidden="true">📍</span> Tìm quán gần tôi trên Google Maps';
  }

  // Kiểm tra trình duyệt có hỗ trợ Geolocation không
  if (!navigator.geolocation) {
    resetButton();
    showManualAreaFallback('Trình duyệt này chưa hỗ trợ định vị GPS 🧭 Bạn hãy nhập khu vực đang ở dưới đây nhé:');
    return;
  }

  // Gọi Geolocation với timeout 10 giây và enableHighAccuracy: true
  navigator.geolocation.getCurrentPosition(
    (position) => {
      resetButton();
      openGoogleMaps(dish, position.coords);
    },
    (error) => {
      resetButton();
      handleGeolocationError(error);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }
  );
}

/**
 * Xử lý thông báo lỗi hài hước và hiện ô nhập khu vực thủ công
 */
function handleGeolocationError(error) {
  let msg = '';
  let showGuide = false;

  // error.PERMISSION_DENIED = 1
  if (error && (error.code === 1 || error.code === error.PERMISSION_DENIED)) {
    msg = 'Ối! Bạn chưa cấp quyền vị trí cho MealMate kìa! 🙈 Vui lòng bật lại quyền hoặc nhập nhanh khu vực bạn đang đứng ở dưới:';
    showGuide = true;
  } else if (error && (error.code === 3 || error.code === error.TIMEOUT)) {
    // error.TIMEOUT = 3
    msg = 'Định vị hơi lâu như chờ crush nhắn tin vậy! 😴 Thôi để khỏi đói bụng, bạn nhập nhanh khu vực (ví dụ: Thái Nguyên, Cầu Giấy...) để mở Maps luôn nha:';
  } else {
    // error.POSITION_UNAVAILABLE = 2 hoặc lỗi khác
    msg = 'Tín hiệu GPS đang trốn kỹ quá không tìm ra! 🧭 Nhập nhanh khu vực bạn đang ở để MealMate mở Google Maps chuẩn chỉ nhé:';
  }

  showManualAreaFallback(msg, showGuide);
}

/**
 * Hiển thị khung nhập khu vực thủ công
 */
function showManualAreaFallback(message, showGuide = false) {
  dom.manualLocationMsg.textContent = message;
  dom.manualLocationGuide.style.display = showGuide ? 'block' : 'none';

  // Lấy khu vực đã lưu trong localStorage nếu có (KHÔNG lưu tọa độ GPS)
  const savedArea = localStorage.getItem(USER_AREA_STORAGE_KEY) || '';
  dom.manualLocationInput.value = savedArea;

  dom.manualLocationBox.style.display = 'flex';
  dom.manualLocationInput.focus();
}

/**
 * Đóng Modal
 */
function closeModal() {
  dom.resultModal.style.display = 'none';
}

// ============================================================================
// 7. LỊCH SỬ 10 LẦN GẮP GẦN NHẤT
// ============================================================================

function renderHistory() {
  const history = getHistory();
  dom.historyContainer.innerHTML = '';

  if (history.length === 0) {
    dom.historyContainer.innerHTML = `
      <div class="history-empty">Chưa có món nào được gắp. Hãy thử bấm "GẮP!" ngay nhé! 🍜</div>
    `;
    return;
  }

  history.forEach(item => {
    const card = document.createElement('div');
    card.className = 'history-item-card';

    const rarityBg = item.rarity ? item.rarity.bgColor : '#FFE6A7';
    const rarityText = item.rarity ? item.rarity.textColor : '#5B4636';
    const rarityName = item.rarity ? item.rarity.name : 'Bình dân';

    const dishRef = DISHES.find(d => d.id === item.id);
    const safeEmoji = getDishEmoji(dishRef || item);
    const pastelBg = getCategoryPastelColor(item.category);
    let mediaHtml = `<div class="history-item-emoji">${safeEmoji}</div>`;

    if (SHOW_DISH_IMAGES) {
      const resolved = dishRef ? resolveDishMedia(dishRef) : { src: null, alt: item.name };
      mediaHtml = resolved.src
        ? `<img class="history-item-img" src="${escapeHtml(resolved.src)}" alt="${escapeHtml(resolved.alt)}" width="48" height="48" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><div class="history-item-fallback" style="display: none; background-color: ${pastelBg};">${safeEmoji}</div>`
        : `<div class="history-item-fallback" style="background-color: ${pastelBg};">${safeEmoji}</div>`;
    }

    card.innerHTML = `
      ${mediaHtml}
      <div class="history-item-details">
        <h4 class="history-item-name" title="${item.name}">${item.name}</h4>
        <div class="history-item-meta">
          <span class="history-item-price">${formatVND(item.price)}</span>
          <span class="badge-rarity" style="background-color: ${rarityBg}; color: ${rarityText};">${rarityName}</span>
          <span class="history-item-time">${item.formattedTime}</span>
        </div>
      </div>
    `;

    dom.historyContainer.appendChild(card);
  });
}

// ============================================================================
// 8. KHO MÓN ĂN (CATALOG VIEW)
// ============================================================================

function renderCatalog() {
  const activeBtn = document.querySelector('.cat-filter-btn.active');
  const cat = activeBtn ? activeBtn.dataset.cat : 'all';
  const keyword = dom.catalogSearchInput.value.trim().toLowerCase();

  const filtered = DISHES.filter(dish => {
    // Lọc danh mục
    let matchCat = (cat === 'all') || (dish.category === cat);

    // Lọc theo chế độ ăn 3 trạng thái ('all' | 'veg' | 'meat')
    let matchDiet = true;
    if (state.diet === 'veg') {
      matchDiet = dish.vegetarian === true;
    } else if (state.diet === 'meat') {
      matchDiet = dish.vegetarian === false;
    }

    // Lọc từ khóa tìm kiếm
    let matchSearch = true;
    if (keyword) {
      matchSearch = dish.name.toLowerCase().includes(keyword) ||
                    dish.comment.toLowerCase().includes(keyword);
    }

    return matchCat && matchDiet && matchSearch;
  });

  dom.catalogCountBadge.textContent = filtered.length;
  dom.dishGrid.innerHTML = '';

  if (filtered.length === 0) {
    dom.dishGrid.innerHTML = `
      <div class="history-empty" style="grid-column: 1 / -1;">
        Không tìm thấy món ăn nào khớp với bộ lọc hoặc từ khóa "${keyword}". Thử đổi chế độ ăn hoặc tìm món khác nha! 🥑
      </div>
    `;
    return;
  }

  filtered.forEach(dish => {
    const rarity = getRarityByPrice(dish.price);
    const card = document.createElement('article');
    card.className = 'dish-card';

    const savedArea = localStorage.getItem(USER_AREA_STORAGE_KEY) || '';
    const queryText = savedArea ? buildDishSearchQuery(dish, savedArea) : (buildDishSearchQuery(dish) + ' gần tôi');
    const mapsQuery = encodeURIComponent(queryText);

    const isHotpot = dish.category === 'hotpot';
    const priceDisplay = isHotpot ? `${formatVND(dish.price)} / người` : formatVND(dish.price);
    const groupBadge = isHotpot ? '<span class="badge-group-dish">👥 Ăn nhóm</span>' : '';

    const safeEmoji = getDishEmoji(dish);
    const pastelBg = getCategoryPastelColor(dish.category);
    let illustrationBadge = '';
    let cardMediaHtml = `<div class="dish-card-emoji-box" aria-hidden="true">${safeEmoji}</div>`;

    if (SHOW_DISH_IMAGES) {
      const media = resolveDishMedia(dish);
      const aiCornerBadge = media.isAI ? '<span class="badge-ai-corner">Ảnh AI</span>' : '';
      illustrationBadge = (media.isGroupIllustration && !media.isAI) ? '<span class="badge-illustration">Ảnh minh họa</span>' : '';
      cardMediaHtml = media.src
        ? `<div class="dish-card-media">
             <img class="dish-card-img" src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" width="88" height="88" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'; if(this.nextElementSibling.nextElementSibling) this.nextElementSibling.nextElementSibling.style.display='none';">
             <div class="dish-card-fallback-tile" aria-hidden="true" style="display: none; background-color: ${pastelBg};"><span class="fallback-emoji-glyph">${safeEmoji}</span></div>
             ${aiCornerBadge}
           </div>`
        : `<div class="dish-card-fallback-tile" aria-hidden="true" style="background-color: ${pastelBg};"><span class="fallback-emoji-glyph">${safeEmoji}</span></div>`;
    }

    card.innerHTML = `
      <div class="dish-card-header">
        ${cardMediaHtml}
        <h3 class="dish-card-title">${dish.name}</h3>
      </div>

      <div class="dish-card-badges">
        <span class="badge-rarity" style="background-color: ${rarity.bgColor}; color: ${rarity.textColor};">
          ${rarity.icon} ${rarity.name}
        </span>
        ${illustrationBadge}
        ${groupBadge}
        ${dish.vegetarian ? '<span class="badge-veg">🌱 Chay</span>' : ''}
      </div>

      <div class="dish-card-price">${priceDisplay}</div>
      <p class="dish-card-comment"><span class="dish-card-comment-text">"${dish.comment}"</span></p>

      <div class="dish-card-footer">
        <span style="font-size: 0.8rem; font-weight: 700; color: var(--cacao-light);">
          Nhóm: ${getCategoryLabel(dish.category)}
        </span>
        <a href="https://www.google.com/maps/search/?api=1&query=${mapsQuery}" 
           target="_blank" rel="noopener noreferrer" 
           class="btn-card-map" 
           aria-label="Tìm quán bán ${dish.name} gần tôi trên Google Maps">
          📍 Tìm quán
        </a>
      </div>
    `;

    dom.dishGrid.appendChild(card);
  });
}

/**
 * Cập nhật số lượng hiển thị trên các nút danh mục của Kho Món
 */
function updateCatalogButtonCounts() {
  const counts = {
    all: DISHES.length,
    breakfast: DISHES.filter(d => d.category === 'breakfast').length,
    lunch: DISHES.filter(d => d.category === 'lunch').length,
    dinner: DISHES.filter(d => d.category === 'dinner').length,
    hotpot: DISHES.filter(d => d.category === 'hotpot').length,
    drink: DISHES.filter(d => d.category === 'drink').length,
    snack: DISHES.filter(d => d.category === 'snack').length,
    party: DISHES.filter(d => d.category === 'party').length
  };

  dom.catFilterBtns.forEach(btn => {
    const cat = btn.dataset.cat;
    if (cat === 'all') btn.textContent = `Tất cả (${counts.all})`;
    else if (cat === 'breakfast') btn.textContent = `🍳 Ăn sáng (${counts.breakfast})`;
    else if (cat === 'lunch') btn.textContent = `🍛 Ăn trưa (${counts.lunch})`;
    else if (cat === 'dinner') btn.textContent = `🍲 Ăn tối (${counts.dinner})`;
    else if (cat === 'hotpot') btn.textContent = `🫕 Lẩu (${counts.hotpot})`;
    else if (cat === 'drink') btn.textContent = `🧋 Đồ uống (${counts.drink})`;
    else if (cat === 'snack') btn.textContent = `🍟 Ăn vặt (${counts.snack})`;
    else if (cat === 'party') btn.textContent = `🍻 Món nhậu (${counts.party})`;
  });
}

// ============================================================================
// 9. MỤC NGUỒN ẢNH TỰ ĐỘNG (IMAGE CREDITS)
// ============================================================================

/**
 * Tự động tổng hợp nguồn ảnh từ imageCredit, imageSource, imageLicense của các món có ảnh
 */
function renderImageCredits() {
  if (!SHOW_DISH_IMAGES) {
    if (dom.imageCreditsSection) {
      dom.imageCreditsSection.style.display = 'none';
    }
    return;
  }

  if (dom.imageCreditsSection) {
    dom.imageCreditsSection.style.display = '';
  }
  if (!dom.imageCreditsList) return;

  const dishesWithImages = DISHES.filter(d => d.image && d.imageApproved === true);
  const groupEntries = Object.entries(state.imageGroups || {}).filter(([, info]) => info && info.image && info.imageApproved === true);

  if (dishesWithImages.length === 0 && groupEntries.length === 0) {
    dom.imageCreditsList.innerHTML = `
      <p class="credits-empty">
        Hiện các món ăn đang hiển thị bằng thẻ emoji pastel. Nguồn ảnh sẽ tự động cập nhật khi có ảnh món ăn hoặc ảnh minh họa nhóm.
      </p>
    `;
    return;
  }

  dom.imageCreditsList.innerHTML = '';

  dishesWithImages.forEach(dish => {
    const item = document.createElement('div');
    item.className = 'credit-item';

    const creditText = dish.imageCredit ? `Ảnh: ${escapeHtml(dish.imageCredit)}` : 'Ảnh: Chưa rõ tác giả';
    const licenseText = dish.imageLicense ? `(${escapeHtml(dish.imageLicense)})` : '';
    const sourceHtml = dish.imageSource
      ? `<a href="${escapeHtml(dish.imageSource)}" target="_blank" rel="noopener noreferrer" class="credit-source-link">Nguồn</a>`
      : '';

    item.innerHTML = `
      <span>${dish.emoji} <strong>${escapeHtml(dish.name)}</strong>:</span>
      <span>${creditText} ${licenseText}</span>
      ${sourceHtml}
    `;
    dom.imageCreditsList.appendChild(item);
  });

  groupEntries.forEach(([kw, info]) => {
    const item = document.createElement('div');
    item.className = 'credit-item';

    const creditText = info.imageCredit ? `Ảnh: ${escapeHtml(info.imageCredit)}` : 'Ảnh: Chưa rõ tác giả';
    const licenseText = info.imageLicense ? `(${escapeHtml(info.imageLicense)})` : '';
    const sourceHtml = info.imageSource
      ? `<a href="${escapeHtml(info.imageSource)}" target="_blank" rel="noopener noreferrer" class="credit-source-link">Nguồn</a>`
      : '';

    item.innerHTML = `
      <span>🖼️ <strong>Nhóm "${escapeHtml(kw)}"</strong> (Ảnh minh họa):</span>
      <span>${creditText} ${licenseText}</span>
      ${sourceHtml}
    `;
    dom.imageCreditsList.appendChild(item);
  });
}

// Khởi chạy khi DOM sẵn sàng
document.addEventListener('DOMContentLoaded', init);
