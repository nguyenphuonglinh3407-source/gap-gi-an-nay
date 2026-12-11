/**
 * Danh sách món ăn cho web app "MealMate"
 * Phân loại:
 * - 'breakfast': Ăn sáng
 * - 'lunch': Ăn trưa
 * - 'dinner': Ăn tối
 * - 'hotpot': Lẩu
 * - 'drink': Đồ uống
 * - 'snack': Ăn vặt
 * - 'party': Món nhậu
 *
 * Các trường tùy chọn cho ảnh món ăn:
 * - image?: string       Đường dẫn ảnh (ví dụ: 'images/dishes/pho-bo.webp')
 * - imageAlt?: string    Mô tả ngắn tiếng Việt cho thuộc tính alt
 * - imageCredit?: string Tác giả hoặc chủ sở hữu ảnh
 * - imageSource?: string Liên kết tới trang nguồn gốc (nếu có)
 * - imageLicense?: string Giấy phép sử dụng (ví dụ: 'CC BY-SA 4.0', 'Tự chụp', ...)
 */

export const DISHES = [
  // ==========================================
  // 1. ĂN SÁNG (BREAKFAST) - 22 món
  // ==========================================
  {
    id: 'b01',
    name: 'Phở bò tái lăn Hà Nội',
    category: 'breakfast',
    price: 50000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Bò xào lửa lớn thơm nức mùi gừng tỏi, húp ngụm nước dùng tỉnh cả ngái ngủ.',
    searchKeyword: 'phở bò',
    mapsKeyword: 'phở bò'
  },
  {
    id: 'b02',
    name: 'Phở gà ta lá chanh thanh ngọt',
    category: 'breakfast',
    price: 45000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Thịt gà ta da giòn thịt ngọt, rắc lá chanh thái chỉ thơm bừng buổi sớm.',
    searchKeyword: 'phở gà',
    mapsKeyword: 'phở gà'
  },
  {
    id: 'b03',
    name: 'Phở nấm rơm đậu hũ nước dùng hồi quế chay',
    category: 'breakfast',
    price: 35000,
    vegetarian: true,
    emoji: '🍜',
    comment: 'Nước dùng ngọt tự nhiên từ rau củ ninh kỹ, nhẹ bụng thanh tịnh đầu ngày.',
    searchKeyword: 'phở chay',
    veggieImageGroup: 'phở chay',
    mapsKeyword: 'phở chay'
  },
  {
    id: 'b04',
    name: 'Bánh mì ốp la hai trứng xíu mại',
    category: 'breakfast',
    price: 25000,
    vegetarian: false,
    emoji: '🍳',
    comment: 'Lòng đỏ lòng đào béo ngậy chấm bánh mì giòn rụm, sáng ra tràn trề năng lượng.',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì'
  },
  {
    id: 'b05',
    name: 'Bánh mì que cay Hải Phòng',
    category: 'breakfast',
    price: 15000,
    vegetarian: false,
    emoji: '🥖',
    comment: 'Gọn gàng vừa tay cầm vừa chạy xe, chí chương cay tê đầu lưỡi.',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì que'
  },
  {
    id: 'b06',
    name: 'Bánh mì bơ sữa nướng giòn rụm',
    category: 'breakfast',
    price: 15000,
    vegetarian: true,
    emoji: '🥖',
    comment: 'Ngọt ngào béo thơm mùi bơ sữa tuổi thơ, siêu rẻ mà ấm bụng.',
    searchKeyword: 'bánh chay',
    veggieImageGroup: 'bánh chay',
    mapsKeyword: 'bánh mì chay'
  },
  {
    id: 'b07',
    name: 'Bánh cuốn nóng nhân thịt mộc nhĩ hành phi',
    category: 'breakfast',
    price: 30000,
    vegetarian: false,
    emoji: '🥟',
    comment: 'Bánh tráng mỏng tang ướt mềm, chấm nước mắm cà cuống thơm lừng.',
    image: 'images/dishes/banh-cuon-nong-nhan-thit-moc-nhi-hanh-phi.webp',
    imageAlt: 'Ảnh món Bánh cuốn nóng nhân thịt mộc nhĩ hành phi',
    imageCredit: 'Casablanca1911 at vi.wikipedia',
    imageSource: 'https://commons.wikimedia.org/wiki/File:B%C3%A1nh_cu%E1%BB%91n_Thanh_Tr%C3%AC.jpg',
    imageLicense: 'Public domain',
    searchKeyword: 'bánh cuốn',
    imageApproved: true,
    mapsKeyword: 'bánh cuốn'
  },
  {
    id: 'b08',
    name: 'Bánh cuốn chay nhân nấm hương củ sắn',
    category: 'breakfast',
    price: 20000,
    vegetarian: true,
    emoji: '🥟',
    comment: 'Thanh mát chấm nước tương tỏi ớt, ăn bao nhiêu đĩa cũng không ngán.',
    searchKeyword: 'bánh chay',
    veggieImageGroup: 'bánh chay',
    mapsKeyword: 'bánh cuốn chay'
  },
  {
    id: 'b09',
    name: 'Xôi xéo mỡ hành đậu xanh ruốc thịt',
    category: 'breakfast',
    price: 20000,
    vegetarian: false,
    emoji: '🍚',
    comment: 'Hạt xôi vàng ươm dẻo quánh, lát đậu xanh bùi bùi xắn đẫm mỡ hành.',
    image: 'images/dishes/xoi-xeo-mo-hanh-dau-xanh-ruoc-thit.webp',
    imageAlt: 'Ảnh món Xôi xéo mỡ hành đậu xanh ruốc thịt',
    imageCredit: 'Viethavvh',
    imageSource: 'https://commons.wikimedia.org/wiki/File:X%C3%B4i_x%C3%A9o.jpg',
    imageLicense: 'CC BY-SA 4.0',
    searchKeyword: 'xôi',
    imageApproved: true,
    mapsKeyword: 'xôi xéo'
  },
  {
    id: 'b10',
    name: 'Xôi bắp nếp dừa nạo đậu xanh chay',
    category: 'breakfast',
    price: 15000,
    vegetarian: true,
    emoji: '🌽',
    comment: 'Hạt bắp dẻo bung hạt sen dừa nạo, gói lá chuối thơm nức mùi quê.',
    searchKeyword: 'xôi',
    veggieImageGroup: 'xôi',
    mapsKeyword: 'xôi bắp chay'
  },
  {
    id: 'b11',
    name: 'Xôi gấc đỏ đậu phộng đường dừa chay',
    category: 'breakfast',
    price: 15000,
    vegetarian: true,
    emoji: '🍧',
    comment: 'Sắc đỏ may mắn cho cả ngày suôn sẻ, ngọt thơm béo ngậy vị dừa.',
    image: 'images/dishes/xoi-gac-do-dau-phong-duong-dua-chay.webp',
    imageAlt: 'Ảnh món Xôi gấc đỏ đậu phộng đường dừa chay',
    imageCredit: 'Nguyễn Thanh Quang 07:20, 3 December 2007 (UTC)',
    imageSource: 'https://commons.wikimedia.org/wiki/File:X%C3%B4i_g%E1%BA%A5c.JPG',
    imageLicense: 'Public domain',
    searchKeyword: 'xôi',
    imageApproved: true,
    veggieImageGroup: 'xôi',
    mapsKeyword: 'xôi gấc chay'
  },
  {
    id: 'b12',
    name: 'Bún mọc sườn non dọc mùng',
    category: 'breakfast',
    price: 40000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Viên mọc nấm giòn sần sật, dọc mùng thanh mát chua dịu vị sấu.',
    image: 'images/dishes/bun-moc-suon-non-doc-mung.webp',
    imageAlt: 'Ảnh món Bún mọc sườn non dọc mùng',
    imageCredit: 'Viethavvh',
    imageSource: 'https://commons.wikimedia.org/wiki/File:B%C3%BAn_m%E1%BB%8Dc_s%C6%B0%E1%BB%9Dn.jpg',
    imageLicense: 'CC BY-SA 4.0',
    searchKeyword: 'bún mọc',
    imageApproved: true,
    mapsKeyword: 'bún mọc'
  },
  {
    id: 'b13',
    name: 'Bún thang ngũ sắc phố cổ Hà Nội',
    category: 'breakfast',
    price: 55000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Cầu kỳ tinh tế như một tác phẩm nghệ thuật, nước dùng ngọt sâu thăm thẳm.',
    image: 'images/dishes/bun-thang-ngu-sac-pho-co-ha-noi.webp',
    imageAlt: 'Ảnh món Bún thang ngũ sắc phố cổ Hà Nội',
    imageCredit: 'Nguyễn Thanh Quang',
    imageSource: 'https://commons.wikimedia.org/wiki/File:B%C3%BAn_thang.JPG',
    imageLicense: 'CC BY-SA 3.0',
    searchKeyword: 'bún mọc',
    imageApproved: true,
    mapsKeyword: 'bún thang'
  },
  {
    id: 'b14',
    name: 'Bún riêu chay giò nấm đậu hũ',
    category: 'breakfast',
    price: 25000,
    vegetarian: true,
    emoji: '🥘',
    comment: 'Chua thanh vị giấm bỗng tự nhiên, riêu đậu bồng bềnh đưa miệng.',
    searchKeyword: 'món nước chay',
    veggieImageGroup: 'món nước chay',
    mapsKeyword: 'bún riêu chay'
  },
  {
    id: 'b15',
    name: 'Cháo lòng heo dồi chiên giòn',
    category: 'breakfast',
    price: 35000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Bát cháo sánh mịn cay nồng hạt tiêu, ấm sực người những sáng se lạnh.',
    image: 'images/dishes/chao-long-heo-doi-chien-gion.webp',
    imageAlt: 'Ảnh món Cháo lòng heo dồi chiên giòn',
    imageCredit: 'hongnhung106',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Ch%C3%A1o_l%C3%B2ng.jpg',
    imageLicense: 'CC BY 2.0',
    searchKeyword: 'cháo',
    imageApproved: true,
    mapsKeyword: 'cháo lòng'
  },
  {
    id: 'b16',
    name: 'Cháo đậu xanh đường phèn quẩy nóng',
    category: 'breakfast',
    price: 15000,
    vegetarian: true,
    emoji: '🥣',
    comment: 'Mát ruột bổ tỳ, món cháo mộc mạc nuôi lớn biết bao thế hệ học trò.',
    searchKeyword: 'cháo',
    veggieImageGroup: 'cháo chay',
    mapsKeyword: 'cháo chay'
  },
  {
    id: 'b17',
    name: 'Cháo nấm yến mạch củ sen chay',
    category: 'breakfast',
    price: 25000,
    vegetarian: true,
    emoji: '🥣',
    comment: 'Bổ dưỡng nhẹ bụng, chuẩn chế độ ăn healthy thanh lọc cơ thể.',
    searchKeyword: 'cháo',
    veggieImageGroup: 'cháo chay',
    mapsKeyword: 'cháo chay'
  },
  {
    id: 'b18',
    name: 'Bánh bao xá xíu trứng cút nóng hổi',
    category: 'breakfast',
    price: 20000,
    vegetarian: false,
    emoji: '🥟',
    comment: 'Vỏ bánh trắng phau xốp mềm, cắn ngập chân răng nhân thịt đậm đà.',
    searchKeyword: 'bánh bao',
    mapsKeyword: 'bánh bao'
  },
  {
    id: 'b19',
    name: 'Bánh bao chay nhân nấm miến mộc nhĩ',
    category: 'breakfast',
    price: 15000,
    vegetarian: true,
    emoji: '🥟',
    comment: 'Nhân nấm xào thơm tiêu đen, ấm nóng đôi tay sớm mùa đông.',
    searchKeyword: 'bánh chay',
    veggieImageGroup: 'bánh chay',
    mapsKeyword: 'bánh bao chay'
  },
  {
    id: 'b20',
    name: 'Hủ tiếu mì gõ sườn heo trứng cút',
    category: 'breakfast',
    price: 30000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Âm thanh gõ lách cách thân quen, sợi hủ tiếu dai dai chan nước hầm xương.',
    searchKeyword: 'hủ tiếu',
    mapsKeyword: 'hủ tiếu'
  },
  {
    id: 'b21',
    name: 'Miến lươn giòn xào rau răm cay nồng',
    category: 'breakfast',
    price: 50000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Thịt lươn chiên giòn tan trong miệng, cay xè hạt tiêu đập tan cơn ngái ngủ.',
    searchKeyword: 'miến',
    mapsKeyword: 'miến lươn'
  },
  {
    id: 'b22',
    name: 'Bánh mì bơ tỏi xúc xích phô mai',
    category: 'breakfast',
    price: 30000,
    vegetarian: false,
    emoji: '🥖',
    comment: 'Ngập tràn phô mai béo ngậy kéo sợi, ăn xong tỉnh táo học tập cả sáng.',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì'
  },

  // ==========================================
  // 2. ĂN TRƯA (LUNCH) - 32 món
  // ==========================================
  {
    id: 'l01',
    name: 'Cơm tấm sườn bì chả',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Hương vị Sài Gòn kinh điển, sườn nướng thơm nức mũi cả xóm!',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm tấm'
  },
  {
    id: 'l02',
    name: 'Cơm tấm sườn non hạt sen chay',
    category: 'lunch',
    price: 35000,
    vegetarian: true,
    emoji: '🍱',
    comment: 'Thanh tịnh tâm hồn, ăn xong thấy nhân từ với cả thế giới.',
    searchKeyword: 'cơm',
    veggieImageGroup: 'cơm chay',
    mapsKeyword: 'cơm tấm chay'
  },
  {
    id: 'l03',
    name: 'Bún chả Hà Nội',
    category: 'lunch',
    price: 50000,
    vegetarian: false,
    emoji: '🥗',
    comment: 'Chả nướng than hoa thơm lừng quyện cùng nước mắm chua ngọt ấm bụng.',
    searchKeyword: 'bún chả',
    mapsKeyword: 'bún chả'
  },
  {
    id: 'l04',
    name: 'Phở bò tái nạm',
    category: 'lunch',
    price: 55000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Nước dùng trong veo thơm nức hồi quế, húp ngụm đầu tiên tỉnh cả người!',
    searchKeyword: 'phở bò',
    mapsKeyword: 'phở bò'
  },
  {
    id: 'l05',
    name: 'Phở nấm hương đậu hũ chay',
    category: 'lunch',
    price: 40000,
    vegetarian: true,
    emoji: '🍜',
    comment: 'Ngọt tự nhiên từ củ cải và bắp mỹ, nhẹ bụng thanh tao cả buổi chiều.',
    searchKeyword: 'phở chay',
    veggieImageGroup: 'phở chay',
    mapsKeyword: 'phở chay'
  },
  {
    id: 'l06',
    name: 'Bánh mì thịt nướng patê',
    category: 'lunch',
    price: 20000,
    vegetarian: false,
    emoji: '🥖',
    comment: 'Nhanh - gọn - giòn rụm, cứu rỗi những buổi trưa chạy deadline sấp mặt.',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì'
  },
  {
    id: 'l07',
    name: 'Bánh mì bơ tỏi nấm chay',
    category: 'lunch',
    price: 20000,
    vegetarian: true,
    emoji: '🥖',
    comment: 'Rẻ bất ngờ, thơm phức mùi bơ thực vật và nấm xào tiêu đen.',
    searchKeyword: 'bánh chay',
    veggieImageGroup: 'bánh chay',
    mapsKeyword: 'bánh mì chay'
  },
  {
    id: 'l08',
    name: 'Bún bò Huế giò heo chả cua',
    category: 'lunch',
    price: 60000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Cay nồng đậm đà vị mắm ruốc, ăn xong mồ hôi tuôn như tắm.',
    searchKeyword: 'bún bò',
    mapsKeyword: 'bún bò Huế'
  },
  {
    id: 'l09',
    name: 'Bún bò Huế chay nấm bào ngư',
    category: 'lunch',
    price: 35000,
    vegetarian: true,
    emoji: '🍲',
    comment: 'Vị sả ớt thơm cay đúng điệu, đậu hũ thấm vị ăn cực dính.',
    searchKeyword: 'món nước chay',
    veggieImageGroup: 'món nước chay',
    mapsKeyword: 'bún bò chay'
  },
  {
    id: 'l10',
    name: 'Cơm gà xối mỡ đùi góc tư',
    category: 'lunch',
    price: 50000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Da giòn tan rôm rốp, cơm đỏ béo ngậy, quên luôn chế độ ăn kiêng.',
    searchKeyword: 'cơm gà',
    mapsKeyword: 'cơm gà'
  },
  {
    id: 'l11',
    name: 'Hủ tiếu Nam Vang thập cẩm',
    category: 'lunch',
    price: 55000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Tôm mực thịt bằm trứng cút, khô hay nước đều cuốn hút kỳ lạ.',
    searchKeyword: 'hủ tiếu',
    mapsKeyword: 'hủ tiếu'
  },
  {
    id: 'l12',
    name: 'Hủ tiếu mì chay củ sen cà rốt',
    category: 'lunch',
    price: 30000,
    vegetarian: true,
    emoji: '🥣',
    comment: 'Nước hầm củ quả ngọt lịm tự nhiên, vừa ngon vừa lành cho bao tử.',
    searchKeyword: 'món nước chay',
    veggieImageGroup: 'món nước chay',
    mapsKeyword: 'hủ tiếu chay'
  },
  {
    id: 'l13',
    name: 'Bún đậu mắm tôm thập cẩm',
    category: 'lunch',
    price: 55000,
    vegetarian: false,
    emoji: '🥒',
    comment: 'Mắm tôm đánh sủi bọt thêm tắc ớt cay xè, chiều nay khỏi thở vào mặt ai!',
    searchKeyword: 'bún đậu',
    mapsKeyword: 'bún đậu'
  },
  {
    id: 'l14',
    name: 'Bún đậu nước tương chả cốm chay',
    category: 'lunch',
    price: 35000,
    vegetarian: true,
    emoji: '🥢',
    comment: 'Đậu rán vàng giòn chấm tương ớt cay ngọt, phiên bản lịch sự thơm tho.',
    searchKeyword: 'bún đậu',
    veggieImageGroup: 'bún đậu',
    mapsKeyword: 'bún đậu chay'
  },
  {
    id: 'l15',
    name: 'Cơm rang dưa bò giòn hạt',
    category: 'lunch',
    price: 50000,
    vegetarian: false,
    emoji: '🍳',
    comment: 'Hạt cơm săn bóng giòn giòn, dưa chua xào bò mềm bao hao cơm.',
    searchKeyword: 'cơm chiên',
    mapsKeyword: 'cơm rang'
  },
  {
    id: 'l16',
    name: 'Cơm chiên trái thơm hạt điều chay',
    category: 'lunch',
    price: 45000,
    vegetarian: true,
    emoji: '🍍',
    comment: 'Màu vàng rực rỡ, vị chua ngọt lạ miệng kích thích mọi giác quan.',
    searchKeyword: 'cơm chiên',
    veggieImageGroup: 'cơm chiên chay',
    mapsKeyword: 'cơm chiên chay'
  },
  {
    id: 'l17',
    name: 'Mì Quảng ếch om nghệ',
    category: 'lunch',
    price: 60000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Nước nhưn đậm đà chấm bánh tráng mè nướng giòn rụm.',
    searchKeyword: 'mì xào',
    mapsKeyword: 'mì Quảng'
  },
  {
    id: 'l18',
    name: 'Mì Quảng chay đậu phụ nấm đùi gà',
    category: 'lunch',
    price: 35000,
    vegetarian: true,
    emoji: '🍜',
    comment: 'Sợi mì mềm vàng óng ả, rắc thêm đậu phộng rang giã nhỏ bùi béo.',
    searchKeyword: 'mì xào',
    veggieImageGroup: 'món nước chay',
    mapsKeyword: 'mì Quảng chay'
  },
  {
    id: 'l19',
    name: 'Bánh canh cua biển nguyên con',
    category: 'lunch',
    price: 120000,
    vegetarian: false,
    emoji: '🦀',
    comment: 'Thịt cua tươi rói ngập bát, ăn xong ví tiền thở dốc nhưng miệng mỉm cười.',
    searchKeyword: 'bánh canh',
    mapsKeyword: 'bánh canh cua'
  },
  {
    id: 'l20',
    name: 'Bánh canh nấm rơm cốt dừa chay',
    category: 'lunch',
    price: 35000,
    vegetarian: true,
    emoji: '🥣',
    comment: 'Nước cốt dừa thơm béo thoang thoảng quyện sợi bánh mềm dẻo.',
    searchKeyword: 'bánh canh',
    veggieImageGroup: 'món nước chay',
    mapsKeyword: 'bánh canh chay'
  },
  {
    id: 'l21',
    name: 'Cơm niêu cá kho tộ canh cua mồng tơi',
    category: 'lunch',
    price: 95000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Cơm cháy giòn tan đáy niêu, cá kho keo quánh đậm đà chuẩn vị mẹ nấu.',
    searchKeyword: 'cơm niêu',
    mapsKeyword: 'cơm niêu'
  },
  {
    id: 'l22',
    name: 'Cơm niêu đậu hũ sốt cà nấm kho tiêu chay',
    category: 'lunch',
    price: 45000,
    vegetarian: true,
    emoji: '🍲',
    comment: 'Mộc mạc giản dị mà vét sạch tận hạt cơm cháy cuối cùng trong niêu.',
    searchKeyword: 'cơm niêu',
    veggieImageGroup: 'cơm chay',
    mapsKeyword: 'cơm niêu chay'
  },
  {
    id: 'l23',
    name: 'Bún riêu cua đồng ốc to giò heo',
    category: 'lunch',
    price: 55000,
    vegetarian: false,
    emoji: '🥘',
    comment: 'Gạch cua bồng bềnh, cà chua đo đỏ, giấm bỗng chua thanh dịu ngọt.',
    searchKeyword: 'bún riêu',
    mapsKeyword: 'bún riêu'
  },
  {
    id: 'l24',
    name: 'Bún riêu chay sữa đậu nành cà chua',
    category: 'lunch',
    price: 30000,
    vegetarian: true,
    emoji: '🥘',
    comment: 'Ria riêu giả bằng váng đậu và nấm cực khéo, vị chua nhẹ đưa miệng.',
    searchKeyword: 'món nước chay',
    veggieImageGroup: 'món nước chay',
    mapsKeyword: 'bún riêu chay'
  },
  {
    id: 'l25',
    name: 'Set Bento bò nướng sốt Teriyaki Nhật Bản',
    category: 'lunch',
    price: 135000,
    vegetarian: false,
    emoji: '🍱',
    comment: 'Sang chảnh chuẩn văn phòng xịn sò, thịt bò mềm tan thơm mùi tương Nhật.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm Nhật'
  },
  {
    id: 'l26',
    name: 'Set Sushi & Maki chay rau củ tươi',
    category: 'lunch',
    price: 75000,
    vegetarian: true,
    emoji: '🍣',
    comment: 'Cơm dẻo chua dịu cuộn bơ, dưa chuột và nấm đông cô sốt teriyaki.',
    searchKeyword: 'sushi',
    veggieImageGroup: 'sushi',
    mapsKeyword: 'sushi chay'
  },
  {
    id: 'l27',
    name: 'Cơm sườn que nướng sốt BBQ đút lò',
    category: 'lunch',
    price: 85000,
    vegetarian: false,
    emoji: '🍖',
    comment: 'Cầm cọng sườn gặm đã đời, sốt BBQ nâu óng bám dính từng thớ thịt.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm sườn'
  },
  {
    id: 'l28',
    name: 'Mì cay hải sản 7 cấp độ',
    category: 'lunch',
    price: 65000,
    vegetarian: false,
    emoji: '🌶️',
    comment: 'Thử thách độ lì lợm của dạ dày, vừa ăn vừa xin thêm khăn giấy lau nước mắt.',
    searchKeyword: 'mì xào',
    mapsKeyword: 'mì cay'
  },
  {
    id: 'l29',
    name: 'Bánh hỏi heo quay lá hẹ mắm nêm',
    category: 'lunch',
    price: 60000,
    vegetarian: false,
    emoji: '🥓',
    comment: 'Da heo nổ cốm giòn rụm, mỡ ngậy vừa phải ăn cùng bánh hỏi mềm mướt.',
    searchKeyword: 'bánh bèo',
    mapsKeyword: 'bánh hỏi'
  },
  {
    id: 'l30',
    name: 'Lẩu mini Tomyum một người ăn',
    category: 'hotpot',
    price: 90000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Độc thân cũng phải ăn ngon! Nồi lẩu sôi sùng sục cay cay chua chua.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu Thái'
  },
  {
    id: 'l31',
    name: 'Bún thịt nướng chả giò đậu phộng',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🥗',
    comment: 'Trộn đều bát bún với rau sống tươi non, chan mắm tỏi ớt là hết sẩy.',
    searchKeyword: 'bún chả',
    mapsKeyword: 'bún thịt nướng'
  },
  {
    id: 'l32',
    name: 'Cơm chay thập cẩm tự chọn 5 món',
    category: 'lunch',
    price: 20000,
    vegetarian: true,
    emoji: '🥗',
    comment: 'Món ăn quốc dân của sinh viên cuối tháng: siêu no, siêu rẻ, bổ dưỡng!',
    searchKeyword: 'cơm',
    veggieImageGroup: 'cơm chay',
    mapsKeyword: 'cơm chay'
  },

  // ==========================================
  // 3. ĂN TỐI (DINNER) - 26 món
  // ==========================================
  {
    id: 'dn01',
    name: 'Cơm gia đình sườn xào chua ngọt canh cua',
    category: 'dinner',
    price: 65000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Cơm nóng dẻo thơm, sườn óng ánh sốt chua ngọt chuẩn vị mâm cơm mẹ nấu.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm gia đình'
  },
  {
    id: 'dn02',
    name: 'Cơm gia đình đậu sốt cà canh rau ngót chay',
    category: 'dinner',
    price: 20000,
    vegetarian: true,
    emoji: '🍱',
    comment: 'Bữa cơm tối đạm bạc mà ấm áp tình thân, nhẹ bụng ngủ ngon không lo mỡ.',
    searchKeyword: 'cơm',
    veggieImageGroup: 'cơm chay',
    mapsKeyword: 'cơm chay'
  },
  {
    id: 'dn03',
    name: 'Cơm rang trứng hành hoa tép khô',
    category: 'dinner',
    price: 20000,
    vegetarian: false,
    emoji: '🍳',
    comment: 'Đơn giản mà gây nghiện, hạt cơm săn giòn vàng ruộm cứu đói cuối tháng.',
    searchKeyword: 'cơm chiên',
    mapsKeyword: 'cơm rang'
  },
  {
    id: 'dn04',
    name: 'Cơm chiên tỏi ớt nấm đùi gà chay',
    category: 'dinner',
    price: 20000,
    vegetarian: true,
    emoji: '🍳',
    comment: 'Hạt cơm thơm nức mũi mùi tỏi phi, nấm dai ngọt sần sật.',
    searchKeyword: 'cơm chiên',
    veggieImageGroup: 'cơm chiên chay',
    mapsKeyword: 'cơm chiên chay'
  },
  {
    id: 'dn05',
    name: 'Cá bống kho tiêu niêu đất canh chua',
    category: 'dinner',
    price: 90000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Nước kho keo quánh đậm đà ăn kèm canh chua thanh mát, vét cạn nồi cơm.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm niêu'
  },
  {
    id: 'dn06',
    name: 'Thịt kho tàu nước dừa trứng vịt',
    category: 'dinner',
    price: 60000,
    vegetarian: false,
    emoji: '🥘',
    comment: 'Miếng thịt vuông vức mềm rục, mỡ trong veo béo ngậy tan ngay đầu lưỡi.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'dn07',
    name: 'Nấm rơm đậu hũ kho tiêu đen chay',
    category: 'dinner',
    price: 35000,
    vegetarian: true,
    emoji: '🍲',
    comment: 'Thấm đượm sốt tương sánh đặc, cay nồng hạt tiêu ấm sực bữa tối se lạnh.',
    searchKeyword: 'đậu hũ',
    veggieImageGroup: 'đậu hũ',
    mapsKeyword: 'đậu hũ chay'
  },
  {
    id: 'dn08',
    name: 'Lẩu bò nhúng giấm ba chỉ bò Mỹ',
    category: 'hotpot',
    price: 135000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Nước dùng chua ngọt sôi sục, cuốn bánh tráng rau rừng chấm mắm nêm đã đời.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu bò'
  },
  {
    id: 'dn09',
    name: 'Lẩu gà lá é Phú Yên cay nồng',
    category: 'hotpot',
    price: 115000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Hương vị đặc sản phố núi, vị the the của lá é hòa quyện vị ngọt của gà ta.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu gà'
  },
  {
    id: 'dn10',
    name: 'Lẩu nấm chay thập cẩm rau xanh',
    category: 'hotpot',
    price: 95000,
    vegetarian: true,
    emoji: '🫕',
    comment: 'Nồi lẩu thanh khiết 7 loại nấm tươi ngọt lịm tự nhiên, detox cơ thể.',
    searchKeyword: 'lẩu',
    veggieImageGroup: 'lẩu chay',
    mapsKeyword: 'lẩu nấm chay'
  },
  {
    id: 'dn11',
    name: 'Lẩu Thái hải sản Tomyum chua cay',
    category: 'hotpot',
    price: 145000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Mực tôm nghêu tươi rói, nước lẩu cốt dừa sả ớt húp đến đâu ấm đến đấy.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu Thái'
  },
  {
    id: 'dn12',
    name: 'Bò nướng tảng sốt tiêu đen phô mai',
    category: 'dinner',
    price: 150000,
    vegetarian: false,
    emoji: '🥩',
    comment: 'Thịt bò mềm mọng nước xèo xèo trên đĩa gang, cuộn phô mai béo ngậy.',
    searchKeyword: 'bò nướng',
    mapsKeyword: 'bò nướng'
  },
  {
    id: 'dn13',
    name: 'Nấm đùi gà và đậu bắp nướng chao chay',
    category: 'dinner',
    price: 50000,
    vegetarian: true,
    emoji: '🍄',
    comment: 'Mùi chao nướng thơm ngất ngây, ăn kèm rau sống mát rượi.',
    searchKeyword: 'rau củ luộc',
    veggieImageGroup: 'gỏi và rau chay',
    mapsKeyword: 'đồ nướng chay'
  },
  {
    id: 'dn14',
    name: 'Bún bò giò gân chả cua buổi tối',
    category: 'dinner',
    price: 55000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Bát bún bốc khói nghi ngút, gân bò dẻo quánh, nước lèo nồng nàn mùi sả.',
    searchKeyword: 'bún bò',
    mapsKeyword: 'bún bò'
  },
  {
    id: 'dn15',
    name: 'Hủ tiếu sa tế bò đậu phộng cay nồng',
    category: 'dinner',
    price: 60000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Vị bùi béo của đậu phộng rang quyện sa tế cay xé lưỡi, ăn xong toát mồ hôi nhẹ người.',
    searchKeyword: 'hủ tiếu',
    mapsKeyword: 'hủ tiếu'
  },
  {
    id: 'dn16',
    name: 'Hủ tiếu Nam Vang chay nấm đông cô',
    category: 'dinner',
    price: 35000,
    vegetarian: true,
    emoji: '🥣',
    comment: 'Nước hầm củ quả trong veo thanh đạm, sợi hủ tiếu dai ngon dễ tiêu hóa.',
    searchKeyword: 'món nước chay',
    veggieImageGroup: 'món nước chay',
    mapsKeyword: 'hủ tiếu chay'
  },
  {
    id: 'dn17',
    name: 'Miến gà đùi xé nấm hương măng khô',
    category: 'dinner',
    price: 50000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Sợi miến dong trong suốt ngấm nước luộc gà béo ngọt, ấm bụng đêm muộn.',
    searchKeyword: 'miến',
    mapsKeyword: 'miến gà'
  },
  {
    id: 'dn18',
    name: 'Miến xào nấm rau củ hạt sen chay',
    category: 'dinner',
    price: 35000,
    vegetarian: true,
    emoji: '🥗',
    comment: 'Sợi miến tơi mềm óng ả, hạt sen bùi bùi ăn no mà không lo nặng bụng.',
    searchKeyword: 'miến',
    veggieImageGroup: 'món xào chiên chay',
    mapsKeyword: 'miến xào chay'
  },
  {
    id: 'dn19',
    name: 'Bánh xèo miền Tây tôm thịt giòn rụm',
    category: 'dinner',
    price: 45000,
    vegetarian: false,
    emoji: '🥞',
    comment: 'Vỏ vàng giòn tan cuốn xấp rau cải xanh, chấm mắm chua ngọt rôm rốp vui tai.',
    searchKeyword: 'bánh xèo',
    mapsKeyword: 'bánh xèo'
  },
  {
    id: 'dn20',
    name: 'Bánh xèo chay nấm kim châm đậu xanh',
    category: 'dinner',
    price: 35000,
    vegetarian: true,
    emoji: '🥞',
    comment: 'Nước cốt dừa thơm béo, nấm giòn ngọt tự nhiên cuốn rau tươi mát lành.',
    searchKeyword: 'bánh xèo',
    veggieImageGroup: 'bánh chay',
    mapsKeyword: 'bánh xèo chay'
  },
  {
    id: 'dn21',
    name: 'Gà nướng muối ớt nguyên con sốt tiêu xanh',
    category: 'dinner',
    price: 200000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Da vàng óng giòn cay, thịt ngọt mềm chấm muối ớt sữa đặc ngon muốn xỉu.',
    searchKeyword: 'gà nướng',
    mapsKeyword: 'gà nướng'
  },
  {
    id: 'dn22',
    name: 'Cháo ếch Singapore niêu đất cay xè',
    category: 'dinner',
    price: 75000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Thịt ếch kho kẹo sánh đậm màu nâu cánh gián, rưới đẫm lên bát cháo trắng thơm lừng.',
    searchKeyword: 'cháo',
    mapsKeyword: 'cháo ếch'
  },
  {
    id: 'dn23',
    name: 'Canh rong biển đậu hũ non hạt sen chay',
    category: 'dinner',
    price: 30000,
    vegetarian: true,
    emoji: '🥣',
    comment: 'Thanh lọc độc tố, đậu hũ mềm mướt tan trong miệng giúp ngủ sâu giấc.',
    searchKeyword: 'đậu hũ',
    veggieImageGroup: 'đậu hũ',
    mapsKeyword: 'cơm chay'
  },
  {
    id: 'dn24',
    name: 'Cơm niêu cá thu sốt cà canh chua bắp chuối',
    category: 'dinner',
    price: 85000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Cơm cháy giòn rụm dưới đáy niêu, cá thu tươi ngọt thịt sốt cà đậm vị.',
    searchKeyword: 'cơm niêu',
    mapsKeyword: 'cơm niêu'
  },
  {
    id: 'dn25',
    name: 'Cơm niêu nấm kho tiêu nấm đùi gà chay',
    category: 'dinner',
    price: 45000,
    vegetarian: true,
    emoji: '🍛',
    comment: 'Cơm cháy giòn tan quẹt sốt nấm kho quánh, đơn giản mà gây nghiện.',
    searchKeyword: 'cơm niêu',
    veggieImageGroup: 'cơm chay',
    mapsKeyword: 'cơm niêu chay'
  },
  {
    id: 'dn26',
    name: 'Lẩu cua đồng bắp bò sườn sụn',
    category: 'hotpot',
    price: 155000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Ria cua bồng bềnh thơm mùi giấm bỗng, tụ tập bạn bè là tuyệt đỉnh.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu cua đồng'
  },

  // ==========================================
  // 4. ĐỒ UỐNG (DRINK) - 22 món
  // ==========================================
  {
    id: 'd01',
    name: 'Cà phê sữa đá Sài Gòn',
    category: 'drink',
    price: 20000,
    vegetarian: true,
    emoji: '☕',
    comment: 'Cú đấm caffeine đập tan cơn buồn ngủ gà gật của buổi chiều.',
    searchKeyword: 'cà phê',
    veggieImageGroup: 'cà phê',
    mapsKeyword: 'cà phê'
  },
  {
    id: 'd02',
    name: 'Bạc xỉu ba tầng ngọt ngào',
    category: 'drink',
    price: 25000,
    vegetarian: true,
    emoji: '🥛',
    comment: 'Dành cho hội ghiền cà phê nhưng sợ tim đập thình thịch.',
    searchKeyword: 'cà phê',
    veggieImageGroup: 'cà phê',
    mapsKeyword: 'bạc xỉu'
  },
  {
    id: 'd03',
    name: 'Trà sữa trân châu đường đen kem cheese',
    category: 'drink',
    price: 55000,
    vegetarian: true,
    emoji: '🧋',
    comment: 'Một ly trà sữa bằng ba ngày chạy bộ, nhưng nốt hôm nay thôi!',
    searchKeyword: 'trà sữa',
    veggieImageGroup: 'trà sữa',
    mapsKeyword: 'trà sữa'
  },
  {
    id: 'd04',
    name: 'Trà sữa truyền thống full topping trân châu',
    category: 'drink',
    price: 35000,
    vegetarian: true,
    emoji: '🧋',
    comment: 'Hút một hơi nhai mỏi cơ hàm, no đến tận bữa tối.',
    searchKeyword: 'trà sữa',
    veggieImageGroup: 'trà sữa',
    mapsKeyword: 'trà sữa'
  },
  {
    id: 'd05',
    name: 'Trà đào cam sả thanh mát',
    category: 'drink',
    price: 40000,
    vegetarian: true,
    emoji: '🍑',
    comment: 'Hương sả thoang thoảng, đào miếng giòn sần sật thổi bay nóng bức.',
    searchKeyword: 'trà trái cây',
    veggieImageGroup: 'trà trái cây',
    mapsKeyword: 'trà đào'
  },
  {
    id: 'd06',
    name: 'Trà lài dâu tằm nha đam hạt chia',
    category: 'drink',
    price: 45000,
    vegetarian: true,
    emoji: '🍓',
    comment: 'Màu hồng ngọc xinh xắn, uống vào thấy tâm hồn đẹp gái/đẹp trai lên hẳn.',
    searchKeyword: 'trà trái cây',
    veggieImageGroup: 'trà trái cây',
    mapsKeyword: 'trà trái cây'
  },
  {
    id: 'd07',
    name: 'Trà sen vàng củ năng kem sữa',
    category: 'drink',
    price: 55000,
    vegetarian: true,
    emoji: '🪷',
    comment: 'Vị bùi bùi của hạt sen, giòn ngọt của củ năng cùng lớp váng sữa béo ngậy.',
    searchKeyword: 'trà trái cây',
    veggieImageGroup: 'trà trái cây',
    mapsKeyword: 'trà sen vàng'
  },
  {
    id: 'd08',
    name: 'Trà tắc khổng lồ xí muội',
    category: 'drink',
    price: 15000,
    vegetarian: true,
    emoji: '🍋',
    comment: 'Bình dân vô địch, chua ngọt đê mê, vừa uống vừa buôn chuyện xuyên trưa.',
    searchKeyword: 'trà trái cây',
    veggieImageGroup: 'trà trái cây',
    mapsKeyword: 'trà tắc'
  },
  {
    id: 'd09',
    name: 'Nước mía sầu riêng cốt dừa',
    category: 'drink',
    price: 20000,
    vegetarian: true,
    emoji: '🥤',
    comment: 'Ngọt béo lịm tim, ngụm đầu bỡ ngỡ, ngụm thứ hai say đắm.',
    searchKeyword: 'nước ép',
    veggieImageGroup: 'nước ép',
    mapsKeyword: 'nước mía'
  },
  {
    id: 'd10',
    name: 'Sinh tố bơ sáp dừa non',
    category: 'drink',
    price: 40000,
    vegetarian: true,
    emoji: '🥑',
    comment: 'Đặc sánh mịn màng, vị béo ngậy tự nhiên cung cấp vitamin tích cực.',
    searchKeyword: 'nước ép',
    veggieImageGroup: 'nước ép',
    mapsKeyword: 'sinh tố'
  },
  {
    id: 'd11',
    name: 'Nước ép cam cà rốt mật ong',
    category: 'drink',
    price: 35000,
    vegetarian: true,
    emoji: '🥕',
    comment: 'Nạp vitamin C sáng mắt đẹp da, rửa sạch mệt mỏi văn phòng.',
    searchKeyword: 'nước ép',
    veggieImageGroup: 'nước ép',
    mapsKeyword: 'nước ép'
  },
  {
    id: 'd12',
    name: 'Matcha đá xay vụn sô-cô-la bánh quy',
    category: 'drink',
    price: 65000,
    vegetarian: true,
    emoji: '🍵',
    comment: 'Xanh mướt dịu mắt, vị đắng nhẹ tinh tế của trà xanh Kyoto.',
    searchKeyword: 'trà sữa',
    veggieImageGroup: 'trà sữa',
    mapsKeyword: 'matcha đá xay'
  },
  {
    id: 'd13',
    name: 'Cold Brew cam vàng ủ lạnh 24h',
    category: 'drink',
    price: 60000,
    vegetarian: true,
    emoji: '🍹',
    comment: 'Vị chua thanh mát lành, gu thưởng thức cà phê thời thượng của dân chill.',
    searchKeyword: 'cà phê',
    veggieImageGroup: 'cà phê',
    mapsKeyword: 'cold brew'
  },
  {
    id: 'd14',
    name: 'Kombucha lựu đỏ lên men tự nhiên',
    category: 'drink',
    price: 50000,
    vegetarian: true,
    emoji: '🍷',
    comment: 'Lăn tăn bọt khí ga tự nhiên, hỗ trợ tiêu hóa sau bữa trưa no ứ nự.',
    searchKeyword: 'trà trái cây',
    veggieImageGroup: 'trà trái cây',
    mapsKeyword: 'kombucha'
  },
  {
    id: 'd15',
    name: 'Nước dừa tươi xiêm gọt vỏ',
    category: 'drink',
    price: 25000,
    vegetarian: true,
    emoji: '🥥',
    comment: 'Thuần khiết từ thiên nhiên, ngọt thanh tự nhiên không hạt đường hoá học.',
    searchKeyword: 'nước ép',
    veggieImageGroup: 'nước ép',
    mapsKeyword: 'nước dừa'
  },
  {
    id: 'd16',
    name: 'Sữa tươi trân châu đường đen trứ danh',
    category: 'drink',
    price: 50000,
    vegetarian: true,
    emoji: '🧋',
    comment: 'Đường đen chảy vân hổ nghệ thuật, lắc 18 lần trước khi cắm ống hút nha!',
    searchKeyword: 'trà sữa',
    veggieImageGroup: 'trà sữa',
    mapsKeyword: 'trà sữa'
  },
  {
    id: 'd17',
    name: 'Trà mãng cầu xiêm chua ngọt giòn tép',
    category: 'drink',
    price: 35000,
    vegetarian: true,
    emoji: '🍈',
    comment: 'Cơn sốt đường phố một thời, nhai tép mãng cầu chua giòn đã cái nư.',
    searchKeyword: 'trà trái cây',
    veggieImageGroup: 'trà trái cây',
    mapsKeyword: 'trà mãng cầu'
  },
  {
    id: 'd18',
    name: 'Trà măng cụt hoa đậu biếc đổi màu',
    category: 'drink',
    price: 45000,
    vegetarian: true,
    emoji: '🫐',
    comment: 'Vừa ngon vừa ảo diệu, chụp tấm hình sống ảo đăng story hút nghìn like.',
    searchKeyword: 'trà trái cây',
    veggieImageGroup: 'trà trái cây',
    mapsKeyword: 'trà măng cụt'
  },
  {
    id: 'd19',
    name: 'Cà phê muối xứ Huế đậm đà',
    category: 'drink',
    price: 30000,
    vegetarian: true,
    emoji: '☕',
    comment: 'Mặn mặn ngọt ngọt đăng đắng, vị giác thăng hoa sau lớp kem muối bồng bềnh.',
    searchKeyword: 'cà phê',
    veggieImageGroup: 'cà phê',
    mapsKeyword: 'cà phê muối'
  },
  {
    id: 'd20',
    name: 'Cà phê trứng sủi bọt ngậy béo',
    category: 'drink',
    price: 45000,
    vegetarian: false,
    emoji: '🥚',
    comment: 'Kem trứng đánh bông mịn như mây, thơm lừng hương cà phê robusta nồng đượm.',
    searchKeyword: 'cà phê',
    mapsKeyword: 'cà phê trứng'
  },
  {
    id: 'd21',
    name: 'Chè bưởi An Giang cốt dừa nước cốt lá dứa',
    category: 'drink',
    price: 25000,
    vegetarian: true,
    emoji: '🥣',
    comment: 'Cùi bưởi giòn sần sật không chút vị đắng, đậu xanh mềm thơm béo.',
    searchKeyword: 'nước ép',
    veggieImageGroup: 'nước ép',
    mapsKeyword: 'chè bưởi'
  },
  {
    id: 'd22',
    name: 'Rau má đậu xanh sữa dừa đá xay',
    category: 'drink',
    price: 25000,
    vegetarian: true,
    emoji: '🌿',
    comment: 'Mát gan giải độc, da láng mịn như da em bé chỉ với một ly xanh mướt.',
    searchKeyword: 'nước ép',
    veggieImageGroup: 'nước ép',
    mapsKeyword: 'rau má'
  },

  // ==========================================
  // 5. ĂN VẶT (SNACK) - 18 món
  // ==========================================
  {
    id: 's01',
    name: 'Bánh tráng trộn khô bò trứng cút',
    category: 'snack',
    price: 25000,
    vegetarian: false,
    emoji: '🥗',
    comment: 'Món ăn vặt huyền thoại mọi cổng trường, ăn một miếng là gắp lia lịa.',
    searchKeyword: 'bánh tráng',
    mapsKeyword: 'bánh tráng trộn'
  },
  {
    id: 's02',
    name: 'Bánh tráng nướng Đà Lạt xúc xích phô mai',
    category: 'snack',
    price: 30000,
    vegetarian: false,
    emoji: '🍕',
    comment: 'Pizza Việt Nam phiên bản nướng than hồng, giòn rụm thơm lừng sốt me mayo.',
    searchKeyword: 'bánh tráng',
    mapsKeyword: 'bánh tráng nướng'
  },
  {
    id: 's03',
    name: 'Bánh tráng cuốn bơ tỏi chay',
    category: 'snack',
    price: 20000,
    vegetarian: true,
    emoji: '🌯',
    comment: 'Béo ngậy thơm nức mũi hành phi và sốt bơ trứng gà chay thơm lừng.',
    searchKeyword: 'bánh tráng',
    veggieImageGroup: 'bánh chay',
    mapsKeyword: 'bánh tráng chay'
  },
  {
    id: 's04',
    name: 'Cá viên chiên nước mắm tỏi ớt',
    category: 'snack',
    price: 45000,
    vegetarian: false,
    emoji: '🍢',
    comment: 'Đảo đẫm nước mắm keo tỏi ớt xào tóp mỡ, hít hà mùi thơm điếc mũi.',
    searchKeyword: 'đồ chiên',
    mapsKeyword: 'cá viên chiên'
  },
  {
    id: 's05',
    name: 'Đậu hũ chiên giòn lắc phô mai xí muội',
    category: 'snack',
    price: 25000,
    vegetarian: true,
    emoji: '🧀',
    comment: 'Vỏ ngoài giòn tan, bên trong mềm mướt như tan trong miệng.',
    searchKeyword: 'đậu hũ',
    veggieImageGroup: 'đậu hũ',
    mapsKeyword: 'đậu hũ chiên'
  },
  {
    id: 's06',
    name: 'Khoai tây chiên sốt phô mai kéo sợi',
    category: 'snack',
    price: 35000,
    vegetarian: true,
    emoji: '🍟',
    comment: 'Kéo sợi phô mai dài cả mét, ăn một miếng quên hết âu lo đời thường.',
    searchKeyword: 'đồ chiên',
    veggieImageGroup: 'món xào chiên chay',
    mapsKeyword: 'khoai tây chiên'
  },
  {
    id: 's07',
    name: 'Bắp xào bơ tôm khô hành hoa',
    category: 'snack',
    price: 25000,
    vegetarian: false,
    emoji: '🌽',
    comment: 'Hạt bắp ngọt lịm óng ả quyện bơ thơm lừng và ruốc tôm mằn mặn.',
    searchKeyword: 'bắp xào',
    mapsKeyword: 'bắp xào'
  },
  {
    id: 's08',
    name: 'Bắp mỹ hấp lá dứa hạt sen chay',
    category: 'snack',
    price: 20000,
    vegetarian: true,
    emoji: '🌽',
    comment: 'Vị ngọt mộc mạc của đồng quê, nhâm nhi lành bụng không lo mỡ máu.',
    searchKeyword: 'bắp xào',
    veggieImageGroup: 'bắp xào',
    mapsKeyword: 'bắp hấp chay'
  },
  {
    id: 's09',
    name: 'Xoài non lắc muối ớt tôm cay xè',
    category: 'snack',
    price: 25000,
    vegetarian: false,
    emoji: '🥭',
    comment: 'Chua chua cay cay rớt nước miếng, nhìn thôi tuyến nước bọt đã hoạt động hết công suất.',
    searchKeyword: 'nước ép',
    mapsKeyword: 'xoài lắc'
  },
  {
    id: 's10',
    name: 'Cóc bao tử ngâm chua ngọt giòn tan',
    category: 'snack',
    price: 20000,
    vegetarian: true,
    emoji: '🍏',
    comment: 'Giòn sần sật, ngâm thấm đẫm ớt hiểm cay nồng, ăn tỉnh cả ngủ gật.',
    searchKeyword: 'nước ép',
    veggieImageGroup: 'nước ép',
    mapsKeyword: 'cóc ngâm'
  },
  {
    id: 's11',
    name: 'Chân gà sả tắc rút xương sốt Thái',
    category: 'snack',
    price: 65000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Giòn sừn sựt đẫm sốt cay ngọt chua thơm nức mùi lá chanh và tắc.',
    searchKeyword: 'món nhậu',
    mapsKeyword: 'chân gà'
  },
  {
    id: 's12',
    name: 'Bánh chuối nếp nướng chan nước cốt dừa',
    category: 'snack',
    price: 20000,
    vegetarian: true,
    emoji: '🍌',
    comment: 'Lớp nếp dẻo thơm khói lá chuối, bên trong ngọt lịm chuối sứ chín tới.',
    searchKeyword: 'đồ chiên',
    veggieImageGroup: 'món xào chiên chay',
    mapsKeyword: 'bánh chuối nướng'
  },
  {
    id: 's13',
    name: 'Nem chua rán phố cổ Hà Nội giòn rụm',
    category: 'snack',
    price: 45000,
    vegetarian: false,
    emoji: '🌭',
    comment: 'Chấm đẫm tương ớt cay nồng, ăn kèm dưa leo giòn rụm chuẩn bài học trò.',
    searchKeyword: 'đồ chiên',
    mapsKeyword: 'nem chua rán'
  },
  {
    id: 's14',
    name: 'Khoai lang kén vàng ươm vừng đen',
    category: 'snack',
    price: 25000,
    vegetarian: true,
    emoji: '🍠',
    comment: 'Bên ngoài giòn xốp, bên trong ngọt bùi dẻo quánh hương nước cốt dừa.',
    searchKeyword: 'đồ chiên',
    veggieImageGroup: 'món xào chiên chay',
    mapsKeyword: 'khoai lang kén'
  },
  {
    id: 's15',
    name: 'Trứng cút lộn xào me tỏi ớt tóp mỡ',
    category: 'snack',
    price: 35000,
    vegetarian: false,
    emoji: '🥚',
    comment: 'Sốt me sánh kẹo chua ngọt, chấm bánh mì vét sạch đĩa không chừa giọt nào.',
    searchKeyword: 'món nhậu',
    mapsKeyword: 'cút lộn'
  },
  {
    id: 's16',
    name: 'Gỏi cuốn tôm thịt chấm tương đen',
    category: 'snack',
    price: 35000,
    vegetarian: false,
    emoji: '🌯',
    comment: 'Thanh đạm mát ruột, tương chấm pha bơ đậu phộng rắc hành phi béo ngậy.',
    searchKeyword: 'bánh cuốn',
    mapsKeyword: 'gỏi cuốn'
  },
  {
    id: 's17',
    name: 'Gỏi cuốn chay ngũ sắc sốt mè rang',
    category: 'snack',
    price: 25000,
    vegetarian: true,
    emoji: '🥗',
    comment: 'Rực rỡ sắc màu bắp cải tím, cà rốt, bơ dưa, ăn bao nhiêu cũng không béo.',
    searchKeyword: 'bánh cuốn',
    veggieImageGroup: 'bánh chay',
    mapsKeyword: 'gỏi cuốn chay'
  },
  {
    id: 's18',
    name: 'Bánh bao chiên nhân nấm thịt xá xíu',
    category: 'snack',
    price: 25000,
    vegetarian: false,
    emoji: '🥟',
    comment: 'Vỏ vàng ươm giòn tan, nhân xá xíu ứa nước ngọt ngào thơm nức mũi.',
    searchKeyword: 'bánh bao',
    mapsKeyword: 'bánh bao chiên'
  },

  // ==========================================
  // 6. MÓN NHẬU (PARTY) - 18 món
  // ==========================================
  {
    id: 'p01',
    name: 'Mực một nắng nướng sa tế cay xè',
    category: 'party',
    price: 160000,
    vegetarian: false,
    emoji: '🦑',
    comment: 'Mực dày mình ngọt lịm, nướng than hoa quẹt sa tế tốn bia phải biết!',
    searchKeyword: 'hải sản',
    mapsKeyword: 'hải sản'
  },
  {
    id: 'p02',
    name: 'Tôm sú sốt Thái cay nồng tái chanh',
    category: 'party',
    price: 150000,
    vegetarian: false,
    emoji: '🦐',
    comment: 'Tôm tươi giòn ngọt, sốt cay nồng bật khóc nhưng vẫn đâm đầu chấm tiếp.',
    searchKeyword: 'hải sản',
    mapsKeyword: 'hải sản'
  },
  {
    id: 'p03',
    name: 'Nấm đùi gà nướng mỡ hành muối ớt chay',
    category: 'party',
    price: 55000,
    vegetarian: true,
    emoji: '🍄',
    comment: 'Nấm nướng xèo xèo mọng nước, dai ngọt chẳng thua gì thịt bò thứ thiệt.',
    searchKeyword: 'rau củ luộc',
    veggieImageGroup: 'gỏi và rau chay',
    mapsKeyword: 'đồ nướng chay'
  },
  {
    id: 'p04',
    name: 'Sụn gà rang muối Hồng Kông giòn sần sật',
    category: 'party',
    price: 85000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Nhai rôm rốp vui tai, muối sả ớt bám đều mặn mà mồi bén số 1.',
    searchKeyword: 'gà nướng',
    mapsKeyword: 'sụn gà'
  },
  {
    id: 'p05',
    name: 'Đậu hũ lướt ván mỡ hành chấm mắm tôm',
    category: 'party',
    price: 40000,
    vegetarian: false,
    emoji: '🧈',
    comment: 'Đậu mềm như lụa, lướt chảo vàng mặt, mỡ hành xanh mướt ngậy béo.',
    searchKeyword: 'đậu hũ',
    mapsKeyword: 'đậu hũ'
  },
  {
    id: 'p06',
    name: 'Đậu hũ non tẩm bột chiên xù sốt tương cay chay',
    category: 'party',
    price: 20000,
    vegetarian: true,
    emoji: '🧈',
    comment: 'Mồi nhắm chay bất bại, vừa rẻ vừa bén, ngồi lai rai tới bến.',
    searchKeyword: 'đậu hũ',
    veggieImageGroup: 'đậu hũ',
    mapsKeyword: 'đậu hũ chay'
  },
  {
    id: 'p07',
    name: 'Lạc rang tỏi ớt húng quế mằn mặn',
    category: 'party',
    price: 20000,
    vegetarian: true,
    emoji: '🥜',
    comment: 'Món quốc dân bàn nhậu: đĩa lạc nhỏ nhưng kéo dài câu chuyện thâu đêm.',
    searchKeyword: 'bắp xào',
    veggieImageGroup: 'bắp xào',
    mapsKeyword: 'lạc rang'
  },
  {
    id: 'p08',
    name: 'Bò tơ nướng tảng cuốn rau rừng bánh tráng',
    category: 'party',
    price: 190000,
    vegetarian: false,
    emoji: '🥩',
    comment: 'Thịt bò tơ mềm ngọt cuốn xấp rau rừng chấm mắm nêm đậm vị Củ Chi.',
    searchKeyword: 'bò nướng',
    mapsKeyword: 'bò tơ'
  },
  {
    id: 'p09',
    name: 'Lẩu bò nhúng giấm ba chỉ cuộn nấm',
    category: 'hotpot',
    price: 165000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Hơi sang xịn mịn! Nước giấm chua ngọt sôi sục, nhúng thịt mềm mướt.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu bò'
  },
  {
    id: 'p10',
    name: 'Lẩu nấm dưỡng sinh thảo mộc chay',
    category: 'hotpot',
    price: 125000,
    vegetarian: true,
    emoji: '🫕',
    comment: 'Thanh lọc cơ thể trên bàn tiệc, 7 loại nấm quý ngọt lành thơm dịu kì.',
    searchKeyword: 'lẩu',
    veggieImageGroup: 'lẩu chay',
    mapsKeyword: 'lẩu nấm chay'
  },
  {
    id: 'p11',
    name: 'Ếch xào lăn cốt dừa cà ri béo ngậy',
    category: 'party',
    price: 110000,
    vegetarian: false,
    emoji: '🥘',
    comment: 'Thịt ếch săn chắc ngọt thơm, chấm bánh mì nóng giòn ăn no căng bụng.',
    searchKeyword: 'món nhậu',
    mapsKeyword: 'ếch xào lăn'
  },
  {
    id: 'p12',
    name: 'Ốc hương sốt trứng muối kéo sợi bánh mì',
    category: 'party',
    price: 140000,
    vegetarian: false,
    emoji: '🐚',
    comment: 'Trứng muối béo ngậy thơm lừng ôm trọn từng con ốc hương giòn ngọt.',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'ốc hương'
  },
  {
    id: 'p13',
    name: 'Ốc bươu nhồi thịt băm hấp lá gừng',
    category: 'party',
    price: 95000,
    vegetarian: false,
    emoji: '🐌',
    comment: 'Rút cọng sả húp ngụm nước ốc ngọt lịm cay ấm cả khoang miệng.',
    searchKeyword: 'hải sản',
    mapsKeyword: 'ốc nhồi thịt'
  },
  {
    id: 'p14',
    name: 'Rau củ luộc kho quẹt tôm khô tóp mỡ',
    category: 'party',
    price: 75000,
    vegetarian: false,
    emoji: '🥦',
    comment: 'Đĩa rau xanh mát quệt chảo kho quẹt keo sền sệt mặn ngọt đậm đà.',
    searchKeyword: 'rau củ luộc',
    mapsKeyword: 'kho quẹt'
  },
  {
    id: 'p15',
    name: 'Rau củ thập cẩm luộc chấm kho quẹt nấm chay',
    category: 'party',
    price: 55000,
    vegetarian: true,
    emoji: '🥦',
    comment: 'Kho quẹt làm từ đậu nấm rim đường thốt nốt, quẹt hết đĩa rau vẫn thèm.',
    searchKeyword: 'rau củ luộc',
    veggieImageGroup: 'gỏi và rau chay',
    mapsKeyword: 'kho quẹt chay'
  },
  {
    id: 'p16',
    name: 'Dê xào xả ớt lăn vừng mè nóng hổi',
    category: 'party',
    price: 145000,
    vegetarian: false,
    emoji: '🥘',
    comment: 'Thịt dê thơm nức không chút mùi hôi, cay nồng ấm lòng những ngày mưa.',
    searchKeyword: 'món nhậu',
    mapsKeyword: 'dê xào'
  },
  {
    id: 'p17',
    name: 'Thịt ba chỉ nướng kim chi kiểu Hàn Quốc',
    category: 'party',
    price: 130000,
    vegetarian: false,
    emoji: '🥓',
    comment: 'Xèo xèo trên vỉ nướng, cuốn xà lách chấm ssamjang cay nồng say đắm.',
    searchKeyword: 'bò nướng',
    mapsKeyword: 'thịt nướng'
  },
  {
    id: 'p18',
    name: 'Thịt nướng xông khói áp chảo sốt tiêu đen',
    category: 'party',
    price: 120000,
    vegetarian: false,
    emoji: '🍖',
    comment: 'Hương khói thơm quyến rũ, cắn miếng thịt mọng nước thấm đẫm tiêu hạt.',
    searchKeyword: 'bò nướng',
    mapsKeyword: 'thịt nướng'
  },

  // ==========================================
  // 7. LẨU (HOTPOT) - Bổ sung đạt >= 18 món (chay ~20%)
  // ==========================================
  {
    id: 'hp01',
    name: 'Lẩu rau củ thập cẩm thanh đạm chay',
    category: 'hotpot',
    price: 85000,
    vegetarian: true,
    emoji: '🫕',
    comment: 'Nồi nước dùng ngọt lịm từ bắp mỹ, củ cải, xua tan ngay cảm giác ngấy dầu mỡ.',
    searchKeyword: 'lẩu',
    veggieImageGroup: 'lẩu chay',
    mapsKeyword: 'lẩu chay'
  },
  {
    id: 'hp02',
    name: 'Lẩu Thái chay nấm bào ngư đậu hũ',
    category: 'hotpot',
    price: 95000,
    vegetarian: true,
    emoji: '🫕',
    comment: 'Chua cay sả tắc thơm nức, húp một muỗng là tỉnh táo cả buổi tối!',
    searchKeyword: 'lẩu',
    veggieImageGroup: 'lẩu chay',
    mapsKeyword: 'lẩu Thái chay'
  },
  {
    id: 'hp03',
    name: 'Lẩu cá kèo lá giang miền Tây chua thanh',
    category: 'hotpot',
    price: 125000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Cá kèo béo ngậy nhúng nước lá giang chua dịu, ăn kèm rau đắng hết bài!',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu cá kèo'
  },
  {
    id: 'hp04',
    name: 'Lẩu riêu cua bắp bò sườn sụn hành phi',
    category: 'hotpot',
    price: 150000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Gạch cua vàng ươm thơm lừng giấm bỗng, nhúng bắp bò giòn sần sật.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu riêu cua'
  },
  {
    id: 'hp05',
    name: 'Lẩu mắm miền Tây cá lóc bông điên điển',
    category: 'hotpot',
    price: 140000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Hương mắm cá linh quyện rau đồng nội, ăn một lần là nhớ thương cả đời!',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu mắm'
  },
  {
    id: 'hp06',
    name: 'Lẩu dê tiềm thuốc bắc tàu hũ ky',
    category: 'hotpot',
    price: 165000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Thịt dê mềm rục thơm thảo mộc, chấm chao đỏ béo ngậy ấm áp ngày se lạnh.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu dê'
  },
  {
    id: 'hp07',
    name: 'Lẩu cháo chim câu hạt sen đậu xanh',
    category: 'hotpot',
    price: 135000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Nồi cháo sánh mịn ngọt thịt chim câu, nhúng thêm tía tô hành lá cực bổ!',
    searchKeyword: 'cháo',
    mapsKeyword: 'lẩu cháo chim'
  },
  {
    id: 'hp08',
    name: 'Lẩu nướng 2 ngăn bò Mỹ hải sản',
    category: 'hotpot',
    price: 175000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Một bên xèo xèo thịt nướng, một bên sôi sục nước lẩu, khỏi phải chọn!',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu nướng'
  },
  {
    id: 'hp09',
    name: 'Lẩu kim chi ba chỉ bò Hàn Quốc cay nồng',
    category: 'hotpot',
    price: 120000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Kim chi chua cay đậm vị kết hợp mì Koreno dai giòn, chuẩn bài phim Hàn.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu kim chi'
  },
  {
    id: 'hp10',
    name: 'Lẩu ếch măng cay lá lốt đồng quê',
    category: 'hotpot',
    price: 125000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Đùi ếch xào măng trúc cay xè, thêm đĩa da ếch chiên giòn rụm lai rai hết sẩy.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu ếch'
  },
  {
    id: 'hp11',
    name: 'Lẩu vịt om sấu khoai môn béo ngậy',
    category: 'hotpot',
    price: 130000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Vị chua thanh của sấu Hà Nội làm thịt vịt mềm ngọt, ăn kèm bún tươi siêu cuốn.',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu vịt'
  },
  {
    id: 'hp12',
    name: 'Lẩu gà ớt hiểm nấm đông cô cay thơm',
    category: 'hotpot',
    price: 135000,
    vegetarian: false,
    emoji: '🫕',
    comment: 'Gà ta chiên sơ hầm ớt hiểm xanh nồng ấm, húp nước dùng thông mũi mát họng!',
    searchKeyword: 'lẩu',
    mapsKeyword: 'lẩu gà'
  },

  // ==========================================
  // 8. BỔ SUNG MÓN MẶN CÂN BẰNG TỈ LỆ - ĂN SÁNG (18 món)
  // ==========================================
  {
    id: 'b23',
    name: 'Phở gà ta da giòn lá chanh',
    category: 'breakfast',
    price: 40000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Thịt gà ta dai ngọt, da vàng ươm giòn sần sật, nước dùng thanh tao hết ý.',
    searchKeyword: 'phở gà',
    mapsKeyword: 'phở gà'
  },
  {
    id: 'b24',
    name: 'Bún thang Hà Nội trứng thái chỉ giò lụa',
    category: 'breakfast',
    price: 45000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Tinh hoa ẩm thực phố cổ, đủ vị gà xé, giò lụa, nấm hương và chút mắm tôm dậy mùi.',
    searchKeyword: 'bún mọc',
    mapsKeyword: 'bún thang'
  },
  {
    id: 'b25',
    name: 'Bánh mì ốp la 2 trứng xúc xích pate',
    category: 'breakfast',
    price: 25000,
    vegetarian: false,
    emoji: '🥖',
    comment: 'Lòng đào béo ngậy chảy tràn trên lớp pate gan thơm lừng, ăn xong tràn đầy năng lượng!',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì'
  },
  {
    id: 'b26',
    name: 'Bánh mì thịt nướng mật ong đồ chua',
    category: 'breakfast',
    price: 25000,
    vegetarian: false,
    emoji: '🥖',
    comment: 'Thịt nướng than hoa cháy cạnh thơm phức, kẹp đồ chua giòn tan ăn sáng cực nhanh.',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì'
  },
  {
    id: 'b27',
    name: 'Xôi xéo hành phi ruốc thịt chả mỡ',
    category: 'breakfast',
    price: 25000,
    vegetarian: false,
    emoji: '🍚',
    comment: 'Đậu xanh bùi béo quyện mỡ hành vàng ươm, thêm miếng chả mỡ là no tới trưa!',
    searchKeyword: 'xôi',
    mapsKeyword: 'xôi xéo'
  },
  {
    id: 'b28',
    name: 'Xôi gà xé nấm đông cô nước tương tỏi',
    category: 'breakfast',
    price: 35000,
    vegetarian: false,
    emoji: '🍚',
    comment: 'Hạt nếp dẻo thơm thấm đẫm nước sốt gà rim đậm đà, ăn một hộp là ghiền.',
    searchKeyword: 'xôi',
    mapsKeyword: 'xôi gà'
  },
  {
    id: 'b29',
    name: 'Bún mọc sườn chua dọc mùng nóng hổi',
    category: 'breakfast',
    price: 40000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Viên mọc nấm hương giòn dai, sườn non mềm rục trong nước dùng chua thanh.',
    searchKeyword: 'bún mọc',
    mapsKeyword: 'bún mọc'
  },
  {
    id: 'b30',
    name: 'Bún cá rô đồng rau cải thì là',
    category: 'breakfast',
    price: 35000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Cá rô chiên giòn rụm không xương, húp nước dùng ngọt thanh mùi thì là.',
    searchKeyword: 'bún cá',
    mapsKeyword: 'bún cá'
  },
  {
    id: 'b31',
    name: 'Cháo sườn sụn quẩy giòn ruốc thịt',
    category: 'breakfast',
    price: 30000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Cháo xay nhuyễn mịn màng, sườn sụn nhai sần sật, rắc thêm chút tiêu xay ấm bụng.',
    searchKeyword: 'cháo',
    mapsKeyword: 'cháo sườn'
  },
  {
    id: 'b32',
    name: 'Cháo lòng tiết canh dồi sụn hành lá',
    category: 'breakfast',
    price: 35000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Dồi sụn béo ngậy, gan bùi tim giòn, ăn kèm quẩy nóng xua tan cơn buồn ngủ.',
    searchKeyword: 'cháo',
    mapsKeyword: 'cháo lòng'
  },
  {
    id: 'b33',
    name: 'Miến lươn giòn Nghệ An rau răm',
    category: 'breakfast',
    price: 45000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Lươn chiên giòn tan thơm lừng hành phi, nước dùng ninh xương lươn đậm đà.',
    searchKeyword: 'miến',
    mapsKeyword: 'miến lươn'
  },
  {
    id: 'b34',
    name: 'Bánh cuốn nhân thịt băm chả quế',
    category: 'breakfast',
    price: 30000,
    vegetarian: false,
    emoji: '🥟',
    comment: 'Bánh tráng mỏng tang mướt mịn, chấm nước mắm cà cuống ấm nóng chuẩn vị.',
    searchKeyword: 'bánh cuốn',
    mapsKeyword: 'bánh cuốn'
  },
  {
    id: 'b35',
    name: 'Hủ tiếu sườn non hoành thánh tôm thịt',
    category: 'breakfast',
    price: 40000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Sợi hủ tiếu dai ngon, sườn mềm tơi kết hợp viên hoành thánh đầy đặn.',
    searchKeyword: 'hủ tiếu',
    mapsKeyword: 'hủ tiếu'
  },
  {
    id: 'b36',
    name: 'Bánh canh chả cá Nha Trang đậm vị biển',
    category: 'breakfast',
    price: 35000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Chả cá thu dai ngọt chiên vàng, nước dùng thanh ngọt cá biển ăn cực bon miệng.',
    searchKeyword: 'bánh canh',
    mapsKeyword: 'bánh canh'
  },
  {
    id: 'b37',
    name: 'Mì vằn thắn xá xíu trứng cút tôm tươi',
    category: 'breakfast',
    price: 45000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Sợi mì trứng vàng óng giòn sần sật, thêm lá hẹ thơm lừng đánh thức vị giác.',
    searchKeyword: 'hủ tiếu',
    mapsKeyword: 'mì vằn thắn'
  },
  {
    id: 'b38',
    name: 'Bánh bao xá xíu trứng cút 2 trứng nóng hổi',
    category: 'breakfast',
    price: 22000,
    vegetarian: false,
    emoji: '🥟',
    comment: 'Nhỏ mà có võ, vỏ bánh xốp mềm ôm trọn nhân thịt trứng cút đậm đà.',
    searchKeyword: 'bánh bao',
    mapsKeyword: 'bánh bao'
  },
  {
    id: 'b39',
    name: 'Bánh giò nóng chả cốm xúc xích',
    category: 'breakfast',
    price: 25000,
    vegetarian: false,
    emoji: '🍙',
    comment: 'Bánh giò mềm mướt núng nính, thêm lát chả cốm dẻo thơm ăn sáng siêu hợp.',
    searchKeyword: 'bánh bèo',
    mapsKeyword: 'bánh giò'
  },
  {
    id: 'b40',
    name: 'Bún bò giò heo chả cua Huế đậm đà',
    category: 'breakfast',
    price: 45000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Mùi mắm ruốc sả ớt quyện khoanh giò heo béo ngậy, nạp full pin cho ngày mới!',
    searchKeyword: 'bún bò',
    mapsKeyword: 'bún bò Huế'
  },

  // ==========================================
  // 9. BỔ SUNG MÓN MẶN - ĂN VẶT (9 món) & MÓN NHẬU (3 món)
  // ==========================================
  {
    id: 's19',
    name: 'Bánh tráng trộn khô bò trứng cút hành phi',
    category: 'snack',
    price: 25000,
    vegetarian: false,
    emoji: '🥗',
    comment: 'Bánh tráng dẻo thấm sốt bò đen sa tế cay xè, thêm xoài xanh chua chua cực cuốn!',
    searchKeyword: 'bánh tráng',
    mapsKeyword: 'bánh tráng trộn'
  },
  {
    id: 's20',
    name: 'Nem chua rán phố cổ chấm tương ớt',
    category: 'snack',
    price: 35000,
    vegetarian: false,
    emoji: '🍢',
    comment: 'Bên ngoài giòn xù, bên trong dẻo dai thơm mùi tỏi tiêu, ăn vặt chiều hết sẩy.',
    searchKeyword: 'đồ chiên',
    mapsKeyword: 'nem chua rán'
  },
  {
    id: 's21',
    name: 'Xúc xích Đức nướng đá lắc bột xí muội',
    category: 'snack',
    price: 20000,
    vegetarian: false,
    emoji: '🌭',
    comment: 'Nóng hổi giòn vỏ sần sật, thơm nức mùi khói nhẹ, ăn một cây vẫn thấy thòm thèm.',
    searchKeyword: 'đồ chiên',
    mapsKeyword: 'xúc xích nướng'
  },
  {
    id: 's22',
    name: 'Cá viên chiên thập cẩm sốt mắm tỏi ớt',
    category: 'snack',
    price: 30000,
    vegetarian: false,
    emoji: '🍡',
    comment: 'Đủ loại cá viên, bò viên, tôm viên đảo mắm tỏi thơm lừng cả con hẻm!',
    searchKeyword: 'đồ chiên',
    mapsKeyword: 'cá viên chiên'
  },
  {
    id: 's23',
    name: 'Bánh mì nướng muối ớt chà bông ruốc thịt',
    category: 'snack',
    price: 25000,
    vegetarian: false,
    emoji: '🥖',
    comment: 'Ép dẹt giòn tan phết bơ sa tế mặn cay, phủ kín ruốc thịt và sốt mayonnaise.',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì nướng'
  },
  {
    id: 's24',
    name: 'Chân gà sả tắc ngâm ớt tỏi giòn sần sật',
    category: 'snack',
    price: 45000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Chua cay mặn ngọt thấm tận xương, vừa gặm vừa cày phim thì còn gì bằng!',
    searchKeyword: 'món nhậu',
    mapsKeyword: 'chân gà'
  },
  {
    id: 's25',
    name: 'Bánh bèo chén tôm cháy mỡ hành miền Trung',
    category: 'snack',
    price: 30000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Chồng chén xếp cao ngất, tôm cháy tơi xốp rưới nước mắm ngọt cay nhẹ.',
    searchKeyword: 'bánh bèo',
    mapsKeyword: 'bánh bèo'
  },
  {
    id: 's26',
    name: 'Khô gà lá chanh xé sợi cay giòn',
    category: 'snack',
    price: 35000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Thịt gà xé sợi đậm đà thơm lừng lá chanh, nhai rôm rốp chống buồn ngủ giờ chiều.',
    searchKeyword: 'món nhậu',
    mapsKeyword: 'khô gà'
  },
  {
    id: 's27',
    name: 'Ốc bươu nhồi thịt hấp sả chấm mắm gừng',
    category: 'snack',
    price: 45000,
    vegetarian: false,
    emoji: '🐚',
    comment: 'Giòn sần sật thịt ốc quyện giò sống mọc nhĩ, chấm mắm gừng cay ấm bụng.',
    searchKeyword: 'hải sản',
    mapsKeyword: 'ốc nhồi thịt'
  },
  {
    id: 'p19',
    name: 'Lòng non xào dưa chua tóp mỡ',
    category: 'party',
    price: 95000,
    vegetarian: false,
    emoji: '🥘',
    comment: 'Lòng giòn sần sật quyện dưa cải chua dịu, đĩa mồi bén cực kỳ tốn đồ uống!',
    searchKeyword: 'món nhậu',
    mapsKeyword: 'lòng xào dưa'
  },
  {
    id: 'p20',
    name: 'Ếch rang muối Hồng Kông giòn rụm',
    category: 'party',
    price: 115000,
    vegetarian: false,
    emoji: '🥘',
    comment: 'Đùi ếch chắc thịt bọc lớp muối rang bùi mặn và sả chiên xù thơm nức mũi.',
    searchKeyword: 'món nhậu',
    mapsKeyword: 'ếch rang muối'
  },
  {
    id: 'p21',
    name: 'Bò tơ cuốn bánh tráng rau rừng mắm nêm',
    category: 'party',
    price: 155000,
    vegetarian: false,
    emoji: '🥩',
    comment: 'Thịt bò tơ mềm ngọt thái mỏng cuốn rau rừng, chấm mắm nêm dứa bằm hết bài!',
    searchKeyword: 'bò nướng',
    mapsKeyword: 'bò tơ'
  },

  // ==========================================
  // 10. BỔ SUNG MÓN MẶN - ĂN TRƯA (26 món)
  // ==========================================
  {
    id: 'l33',
    name: 'Cơm văn phòng sườn xào chua ngọt canh chua',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Sườn non áo sốt cà chua giấm đường bóng bẩy, ăn kèm canh chua giải ngấy.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm văn phòng'
  },
  {
    id: 'l34',
    name: 'Cơm gà xối mỡ da giòn rụm sốt mắm tỏi',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Cơm chiên đỏ hạt tơi, đùi gà da giòn rộp rộp ăn kèm xà lách dưa leo.',
    searchKeyword: 'cơm gà',
    mapsKeyword: 'cơm gà'
  },
  {
    id: 'l35',
    name: 'Cơm thịt kho tàu trứng vịt hột vịt béo',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Ba chỉ kho nước dừa mềm tan, chan nước kho mặn ngọt vào cơm trắng cực đưa cơm!',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'l36',
    name: 'Cơm cá thu sốt cà chua hành thì là',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Khúc cá thu chắc thịt thấm đẫm sốt cà đậm đà, ăn trưa vừa bổ vừa no lâu.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'l37',
    name: 'Cơm bò lúc lắc khoai tây chiên sốt tiêu đen',
    category: 'lunch',
    price: 60000,
    vegetarian: false,
    emoji: '🥩',
    comment: 'Thịt bò thái vuông mềm ngọt xào ớt chuông hành tây thơm lừng mùi bơ tỏi.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'l38',
    name: 'Cơm rang dưa bò hành phi giòn rụm',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍚',
    comment: 'Dưa cải chua giòn quyện thịt bò xào tái và cơm rang tơi hạt nóng hổi.',
    searchKeyword: 'cơm chiên',
    mapsKeyword: 'cơm rang'
  },
  {
    id: 'l39',
    name: 'Cơm niêu cá bống kho tộ canh cua rau đay',
    category: 'lunch',
    price: 65000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Cơm cháy giòn đáy niêu ăn kèm cá bống kho tiêu cay mặn chuẩn cơm nhà!',
    searchKeyword: 'cơm niêu',
    mapsKeyword: 'cơm niêu'
  },
  {
    id: 'l40',
    name: 'Bún chả Hà Nội thịt nướng than hoa nem cua bể',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Chả viên thơm mùi hành khô, thịt ba chỉ cháy cạnh chấm nước mắm đu đủ giòn.',
    searchKeyword: 'bún chả',
    mapsKeyword: 'bún chả'
  },
  {
    id: 'l41',
    name: 'Bún thịt nướng chả giò đậu phộng mỡ hành',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Đầy ắp thịt nướng, chả giò rế giòn rụm chan nước mắm chua ngọt mát ruột.',
    searchKeyword: 'bún chả',
    mapsKeyword: 'bún thịt nướng'
  },
  {
    id: 'l42',
    name: 'Bún cá chấm Hà Nội dọc mùng giòn tan',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Miếng cá rán giòn rụm chấm mắm tỏi ớt, húp thêm bát nước dùng chua dịu.',
    searchKeyword: 'bún cá',
    mapsKeyword: 'bún cá'
  },
  {
    id: 'l43',
    name: 'Mì trộn xá xíu trứng lòng đào tóp mỡ',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Sợi mì dai quyện sốt dầu hào, xá xíu mềm ngọt và lòng đào béo ngậy.',
    searchKeyword: 'mì xào',
    mapsKeyword: 'mì trộn'
  },
  {
    id: 'l44',
    name: 'Phở cuốn thịt bò xào hành tây rau sống',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🌯',
    comment: 'Cuốn bánh phở mềm mát gói thịt bò thơm mùi tỏi, chấm mắm chua ngọt siêu bon.',
    searchKeyword: 'bánh cuốn',
    mapsKeyword: 'phở cuốn'
  },
  {
    id: 'l45',
    name: 'Bánh đa cua Hải Phòng bề bề chả lá lốt',
    category: 'lunch',
    price: 50000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Sợi bánh đa đỏ dai mềm cùng gạch cua, bề bề tươi ngọt và chả lá lốt thơm phức.',
    searchKeyword: 'bún riêu',
    mapsKeyword: 'bánh đa cua'
  },
  {
    id: 'l46',
    name: 'Cơm tấm bì chả trứng ốp la sườn cọng',
    category: 'lunch',
    price: 50000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Combo full topping cho buổi trưa đói meo, chan thêm muỗng mỡ hành là hết sẩy.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm tấm'
  },
  {
    id: 'l47',
    name: 'Mì Ý sốt bò băm phô mai đút lò',
    category: 'lunch',
    price: 55000,
    vegetarian: false,
    emoji: '🍝',
    comment: 'Đổi gió kiểu Âu trưa nay với sốt Bolognese đậm vị thịt bò và phô mai kéo sợi.',
    searchKeyword: 'mì xào',
    mapsKeyword: 'mì Ý'
  },
  {
    id: 'l48',
    name: 'Bún mắm nêm thịt luộc nem chua Đà Nẵng',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Mắm nêm pha thơm ớt tỏi dậy mùi quyến rũ, trộn đều cùng ba chỉ luộc mít non.',
    searchKeyword: 'bún chả',
    mapsKeyword: 'bún mắm nêm'
  },
  {
    id: 'l49',
    name: 'Cơm gà Hải Nam luộc da vàng óng',
    category: 'lunch',
    price: 50000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Cơm nấu nước luộc gà béo thơm, gà ta mềm mọng chấm sốt gừng hành đặc trưng.',
    searchKeyword: 'cơm gà',
    mapsKeyword: 'cơm gà'
  },
  {
    id: 'l50',
    name: 'Cơm sườn non nướng mật ong canh bí đỏ thịt bằm',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Đậm đà vị mật ong nướng thơm phức, thêm bát canh bí đỏ ngọt thanh mát ruột.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm sườn'
  },
  {
    id: 'l51',
    name: 'Bún giả cầy chân giò riềng mẻ mắm tôm',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Chân giò thui vàng hầm riềng mẻ sánh quyện, ăn kèm bún lá thơm lừng ngày mưa.',
    searchKeyword: 'bún bò',
    mapsKeyword: 'bún giả cầy'
  },
  {
    id: 'l52',
    name: 'Cơm chiên dương châu lạp xưởng tôm tươi',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍚',
    comment: 'Đủ màu đậu Hà Lan, cà rốt, lạp xưởng ngọt mặn và tôm tươi săn giòn.',
    searchKeyword: 'cơm chiên',
    mapsKeyword: 'cơm chiên'
  },
  {
    id: 'l53',
    name: 'Miến trộn cua bể mộc nhĩ hành phi',
    category: 'lunch',
    price: 55000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Miến dong dai giòn trộn thịt cua bể ngọt lịm, không hề bị ngấy buổi trưa.',
    searchKeyword: 'miến',
    mapsKeyword: 'miến trộn'
  },
  {
    id: 'l54',
    name: 'Cơm ba chỉ rang cháy cạnh rau muống xào tỏi',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Ba chỉ rang sém cạnh mặn ngọt, gắp cùng rau muống xào tỏi xanh mướt cực đưa cơm.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'l55',
    name: 'Cơm mực nhồi thịt sốt cà chua đậm đà',
    category: 'lunch',
    price: 55000,
    vegetarian: false,
    emoji: '🦑',
    comment: 'Mực ống tươi giòn ôm trọn nhân thịt nấm mộc nhĩ, rưới sốt cà lên cơm nóng.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'l56',
    name: 'Bún riêu cua ốc bươu giò tai chả lụa',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Bát bún riêu full topping chua thanh giấm bỗng, ăn trưa mát mẻ sảng khoái.',
    searchKeyword: 'bún riêu',
    mapsKeyword: 'bún riêu'
  },
  {
    id: 'l57',
    name: 'Cơm trộn Bibimbap thịt bò băm trứng ốp Hàn Quốc',
    category: 'lunch',
    price: 55000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Trộn đều cơm nóng, thịt bò xào, kim chi và tương ớt Gochujang cay ngọt.',
    searchKeyword: 'cơm chiên',
    mapsKeyword: 'cơm trộn'
  },
  {
    id: 'l58',
    name: 'Bánh mì chảo xíu mại pate xúc xích bò bít tết',
    category: 'lunch',
    price: 50000,
    vegetarian: false,
    emoji: '🍳',
    comment: 'Chảo gang sôi xèo xèo đầy ắp topping, xé bánh mì chấm sốt no căng cả chiều!',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì chảo'
  },

  // ==========================================
  // 11. BỔ SUNG MÓN MẶN - ĂN TỐI (18 món)
  // ==========================================
  {
    id: 'dn27',
    name: 'Cơm gia đình cá diêu hồng chiên xù mắm xoài',
    category: 'dinner',
    price: 75000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Cá chiên giòn rụm chấm nước mắm xoài bằm chua ngọt, cả nhà ăn sạch nồi cơm!',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm gia đình'
  },
  {
    id: 'dn28',
    name: 'Sườn non ram mặn ngọt canh cải xanh thịt bằm',
    category: 'dinner',
    price: 55000,
    vegetarian: false,
    emoji: '🍖',
    comment: 'Sườn mềm rục thấm gia vị mặn ngọt hài hòa, bữa tối giản dị mà ấm áp.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'dn29',
    name: 'Bò xào bông thiên lý tỏi phi cơm trắng',
    category: 'dinner',
    price: 65000,
    vegetarian: false,
    emoji: '🥩',
    comment: 'Hoa thiên lý giòn ngọt quyện thịt bò mềm thơm mùi tỏi, nhẹ bụng buổi tối.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'dn30',
    name: 'Tôm sú rang muối Hồng Kông tỏi ớt giòn vỏ',
    category: 'dinner',
    price: 120000,
    vegetarian: false,
    emoji: '🦐',
    comment: 'Tôm chắc thịt vỏ giòn tan phủ lớp vụn tỏi ớt mặn mà thơm nức cả bàn ăn.',
    searchKeyword: 'hải sản',
    mapsKeyword: 'hải sản'
  },
  {
    id: 'dn31',
    name: 'Gà nướng mật ong nguyên con xôi chiên phồng',
    category: 'dinner',
    price: 145000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Da gà bóng bẩy ngọt dịu mật ong, xé ăn cùng xôi chiên phồng dẻo giòn hết ý!',
    searchKeyword: 'xôi',
    mapsKeyword: 'gà nướng'
  },
  {
    id: 'dn32',
    name: 'Vịt quay Lạng Sơn lá mắc mật thơm lừng',
    category: 'dinner',
    price: 130000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Da vịt giòn rụm màu cánh gián, thịt thơm nức mùi lá mắc mật chấm xì dầu ớt.',
    searchKeyword: 'gà nướng',
    mapsKeyword: 'vịt quay'
  },
  {
    id: 'dn33',
    name: 'Mực hấp gừng sả chấm mắm gừng cay ấm',
    category: 'dinner',
    price: 110000,
    vegetarian: false,
    emoji: '🦑',
    comment: 'Mực tươi rói giữ nguyên độ giòn ngọt tự nhiên, thơm thoang thoảng gừng sả.',
    searchKeyword: 'hải sản',
    mapsKeyword: 'hải sản'
  },
  {
    id: 'dn34',
    name: 'Bò nhúng me bánh mì hành tây béo ngậy bơ',
    category: 'dinner',
    price: 95000,
    vegetarian: false,
    emoji: '🥩',
    comment: 'Chảo bơ sôi lăn tăn nhúng thịt bò mềm tan, chan sốt me chua ngọt chấm bánh mì!',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bò nhúng me'
  },
  {
    id: 'dn35',
    name: 'Cơm chiên cá mặn gà xé thơm lừng kiểu Hoa',
    category: 'dinner',
    price: 70000,
    vegetarian: false,
    emoji: '🍚',
    comment: 'Hạt cơm tơi ráo dậy mùi cá mặn đặc trưng, ăn một muỗng là muốn ăn hết đĩa.',
    searchKeyword: 'cơm chiên',
    mapsKeyword: 'cơm chiên'
  },
  {
    id: 'dn36',
    name: 'Miến xào cua bể rau cải ngọt hành phi',
    category: 'dinner',
    price: 85000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Sợi miến tơi mềm không dính bết, đậm vị ngọt của thịt cua bể tươi ngon.',
    searchKeyword: 'miến',
    mapsKeyword: 'miến xào'
  },
  {
    id: 'dn37',
    name: 'Chả cá Lã Vọng thì là mắm tôm bún rối',
    category: 'dinner',
    price: 140000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Cá lăng ướp riềng mẻ rán vàng trên chảo nóng ngập hành lá thì là thơm phức!',
    searchKeyword: 'bún cá',
    mapsKeyword: 'chả cá'
  },
  {
    id: 'dn38',
    name: 'Hủ tiếu xào hải sản tôm mực cải thìa',
    category: 'dinner',
    price: 65000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Hủ tiếu áp chảo sém cạnh thơm mùi khói chảo, hải sản tươi giòn sần sật.',
    searchKeyword: 'hủ tiếu',
    mapsKeyword: 'hủ tiếu xào'
  },
  {
    id: 'dn39',
    name: 'Bún đậu mắm tôm đầy đủ chả cốm dồi sụn',
    category: 'dinner',
    price: 60000,
    vegetarian: false,
    emoji: '🍱',
    comment: 'Mẹt bún đậu chiều tối đầy đặn thịt chân giò, nem rán, đậu mơ chiên giòn nóng hổi.',
    searchKeyword: 'bún đậu',
    mapsKeyword: 'bún đậu'
  },
  {
    id: 'dn40',
    name: 'Nui xào bò lúc lắc trứng ốp la sốt tương ớt',
    category: 'dinner',
    price: 55000,
    vegetarian: false,
    emoji: '🍝',
    comment: 'Nui dai mềm xào sốt cà đậm đà cùng thịt bò mềm ngọt, món khoái khẩu buổi tối.',
    searchKeyword: 'mì xào',
    mapsKeyword: 'nui xào bò'
  },
  {
    id: 'dn41',
    name: 'Cá lóc kho tộ thịt ba chỉ tóp mỡ tiêu xanh',
    category: 'dinner',
    price: 75000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Nồi cá kho sánh kẹo màu cánh gián, ăn với cơm nóng và rau luộc thì hao cơm vô đối.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'dn42',
    name: 'Bánh xèo tôm nhảy giòn rụm rau sống Bình Định',
    category: 'dinner',
    price: 65000,
    vegetarian: false,
    emoji: '🌮',
    comment: 'Vỏ bánh mỏng giòn tan ôm tôm đất tươi ngọt, cuốn bánh tráng chấm mắm nêm.',
    searchKeyword: 'bánh xèo',
    mapsKeyword: 'bánh xèo'
  },
  {
    id: 'dn43',
    name: 'Cháo ếch Singapore cay nồng quẩy nóng',
    category: 'dinner',
    price: 75000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Thố thịt ếch kho hắc xì dầu cay thơm nghi ngút khói, chan vào cháo trắng lá dứa!',
    searchKeyword: 'cháo',
    mapsKeyword: 'cháo ếch'
  },
  {
    id: 'dn44',
    name: 'Bít tết bò Úc sốt tiêu đen khoai tây nghiền',
    category: 'dinner',
    price: 155000,
    vegetarian: false,
    emoji: '🥩',
    comment: 'Thịt bò áp chảo chín vừa giữ trọn nước ngọt, bữa tối sang xịn mịn tự thưởng bản thân.',
    searchKeyword: 'bò nướng',
    mapsKeyword: 'bít tết'
  },

  // ==========================================
  // 12. BỔ SUNG ĐỢT CUỐI CÂN BẰNG 20% CHAY
  // ==========================================
  {
    id: 'b41',
    name: 'Xôi khúc nóng ruốc thịt chả lụa',
    category: 'breakfast',
    price: 20000,
    vegetarian: false,
    emoji: '🍙',
    comment: 'Lá khúc thơm nồng bọc nhân đậu xanh thịt ba chỉ béo ngậy, sáng ăn một nắm là ấm bụng!',
    searchKeyword: 'xôi',
    mapsKeyword: 'xôi khúc'
  },
  {
    id: 'b42',
    name: 'Bánh mì chả cá nóng rau răm tương ớt',
    category: 'breakfast',
    price: 20000,
    vegetarian: false,
    emoji: '🥖',
    comment: 'Ổ bánh mì nóng giòn kẹp chả cá chiên thơm phức, rẻ bất ngờ mà ngon khó cưỡng.',
    searchKeyword: 'bánh mì',
    mapsKeyword: 'bánh mì'
  },
  {
    id: 'b43',
    name: 'Bún cá cay Hải Phòng lòng cá dồi cá',
    category: 'breakfast',
    price: 30000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Đầy ắp cá chiên giòn, chả cá thu và dọc mùng, thêm thìa chí chương cay xè!',
    searchKeyword: 'bún cá',
    mapsKeyword: 'bún cá'
  },
  {
    id: 'b44',
    name: 'Bánh đúc nóng thịt bằm mộc nhĩ hành phi',
    category: 'breakfast',
    price: 25000,
    vegetarian: false,
    emoji: '🥣',
    comment: 'Bánh đúc dẻo quánh chan nước mắm ngọt ấm nóng, ăn sáng ngày se lạnh chuẩn bài.',
    searchKeyword: 'bánh bèo',
    mapsKeyword: 'bánh đúc nóng'
  },
  {
    id: 'b45',
    name: 'Xôi trứng ốp la lạp xưởng pate',
    category: 'breakfast',
    price: 25000,
    vegetarian: false,
    emoji: '🍚',
    comment: 'Lạp xưởng ngọt mặn quyện lòng đào tan chảy trên nền xôi trắng dẻo thơm.',
    searchKeyword: 'xôi',
    mapsKeyword: 'xôi'
  },
  {
    id: 'l59',
    name: 'Cơm chiên trứng thịt bằm dưa leo',
    category: 'lunch',
    price: 30000,
    vegetarian: false,
    emoji: '🍚',
    comment: 'Nhanh gọn lẹ mà vẫn chắc bụng, hạt cơm vàng ươm thơm mùi hành lá phi.',
    searchKeyword: 'cơm chiên',
    mapsKeyword: 'cơm chiên'
  },
  {
    id: 'l60',
    name: 'Bánh canh cua giò heo trứng cút',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Nước dùng sệt sánh ngọt thịt cua, thêm khoanh giò heo béo ngậy ăn trưa siêu đã.',
    searchKeyword: 'bánh canh',
    mapsKeyword: 'bánh canh cua'
  },
  {
    id: 'l61',
    name: 'Cơm cá nục kho mía cà chua',
    category: 'lunch',
    price: 35000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Cá nục kho rục xương ngọt thanh vị mía, gắp miếng cá là trôi veo 2 bát cơm.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'l62',
    name: 'Mì xào giòn hải sản cải ngọt',
    category: 'lunch',
    price: 45000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Sợi mì chiên giòn rụm chan sốt sệt tôm mực nóng hổi, ăn đến đâu giòn tan đến đó.',
    searchKeyword: 'mì xào',
    mapsKeyword: 'mì xào'
  },
  {
    id: 'l63',
    name: 'Cơm gà xé phay rau răm hành tây',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Gà ta xé trộn muối tiêu chanh rau răm thơm nức, ăn kèm cơm nghệ vàng ươm.',
    searchKeyword: 'cơm gà',
    mapsKeyword: 'cơm gà'
  },
  {
    id: 'l64',
    name: 'Bún mọc dọc mùng sườn non Hà Nội',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Viên mọc giòn sần sật, nước dùng xương ninh thanh ngọt nhẹ nhàng buổi trưa.',
    searchKeyword: 'bún mọc',
    mapsKeyword: 'bún mọc'
  },
  {
    id: 'l65',
    name: 'Cơm trứng chiên thịt bằm canh rau cải',
    category: 'lunch',
    price: 30000,
    vegetarian: false,
    emoji: '🍳',
    comment: 'Món quốc dân cứu đói cuối tháng, đơn giản mà lúc nào cũng ngon khó tả!',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'l66',
    name: 'Hủ tiếu khô Sa Đéc thịt bằm gan tôm',
    category: 'lunch',
    price: 40000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Sợi hủ tiếu dẻo dai trộn sốt tương đen béo ngọt, kèm chén súp xương ngọt lịm.',
    searchKeyword: 'hủ tiếu',
    mapsKeyword: 'hủ tiếu khô'
  },
  {
    id: 'dn45',
    name: 'Cơm thịt kho tiêu xanh rau luộc chấm kho quẹt',
    category: 'dinner',
    price: 55000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Thịt ba chỉ kho tiêu cay nồng thơm phức, ăn kèm rau củ luộc xanh mướt.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'dn46',
    name: 'Gà rang gừng sả ớt cơm trắng nóng hổi',
    category: 'dinner',
    price: 60000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Gà ta săn chắc thấm đẫm vị gừng cay ấm và nước mắm mặn mà cực hao cơm.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'dn47',
    name: 'Tôm rim thịt ba chỉ cháy cạnh mặn ngọt',
    category: 'dinner',
    price: 70000,
    vegetarian: false,
    emoji: '🦐',
    comment: 'Món mặn kinh điển của mâm cơm Việt, tôm giòn vỏ quyện thịt ba chỉ béo thơm.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'dn48',
    name: 'Bún bò xào Nam Bộ chả giò đậu phộng',
    category: 'dinner',
    price: 50000,
    vegetarian: false,
    emoji: '🍜',
    comment: 'Thịt bò xào sả thơm nức trộn cùng bún tươi, rau sống và nước mắm chua ngọt.',
    searchKeyword: 'bún bò',
    mapsKeyword: 'bún bò xào'
  },
  {
    id: 'dn49',
    name: 'Cá thu chiên sốt mắm tỏi ớt cơm nóng',
    category: 'dinner',
    price: 75000,
    vegetarian: false,
    emoji: '🍛',
    comment: 'Ngoài giòn trong mềm, áo lớp mắm tỏi ớt óng ánh thơm lừng cả gian bếp.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 'dn50',
    name: 'Canh chua cá lóc bông điên điển cơm trắng',
    category: 'dinner',
    price: 65000,
    vegetarian: false,
    emoji: '🍲',
    comment: 'Vị chua thanh của me, ngọt của cá đồng và hương rau om ngò gai đúng điệu miền Tây.',
    searchKeyword: 'cơm',
    mapsKeyword: 'cơm'
  },
  {
    id: 's28',
    name: 'Bánh tráng nướng Đà Lạt trứng cút xúc xích',
    category: 'snack',
    price: 25000,
    vegetarian: false,
    emoji: '🍕',
    comment: 'Pizza Việt Nam giòn rụm thơm nức mùi hành phi, khô bò và sốt mayonnaise.',
    searchKeyword: 'bánh tráng',
    mapsKeyword: 'bánh tráng nướng'
  },
  {
    id: 'p22',
    name: 'Gà chiên mắm tỏi cánh giòn rụm',
    category: 'party',
    price: 95000,
    vegetarian: false,
    emoji: '🍗',
    comment: 'Cánh gà chiên giòn áo sốt mắm tỏi ớt keo dính tay, mồi bén số một bàn nhậu!',
    searchKeyword: 'gà nướng',
    mapsKeyword: 'gà chiên mắm'
  }
];

// Helper để lấy danh sách theo danh mục hoặc bộ lọc
export function getFilteredDishes({ category = 'all', maxBudget = Infinity, onlyVegetarian = false, diet = 'all' } = {}) {
  return DISHES.filter(dish => {
    const matchCategory = category === 'all' || dish.category === category;
    const matchBudget = dish.price <= maxBudget;
    
    // Xử lý bộ lọc ăn uống 3 trạng thái ('all' | 'veg' | 'meat')
    let matchDiet = true;
    if (diet === 'veg' || onlyVegetarian === true) {
      matchDiet = dish.vegetarian === true;
    } else if (diet === 'meat') {
      matchDiet = dish.vegetarian === false;
    }
    
    return matchCategory && matchBudget && matchDiet;
  });
}
