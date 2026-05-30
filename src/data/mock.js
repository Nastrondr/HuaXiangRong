export const mockProducts = [
  {
    id: 1,
    name: '花想容经典红标挂面',
    shortName: '经典红标',
    price: 19.9,
    originalPrice: 29.9,
    category: '主推经典',
    description: '细韧爽滑，汤拌皆宜。一筒家庭常备，三餐都能安心下锅。',
    specifications: '1kg/筒',
    stock: 100,
    sales: 2356,
    isFeatured: true,
    tags: ['主推经典款', '家庭常备', '汤拌皆宜', '1kg 筒装'],
    status: 'in_stock',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20noodles%20package%20red%20packaging%20traditional%20style&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=noodles%20cooked%20in%20bowl%20soup&image_size=square_hd'
    ],
    sellingPoints: [
      { title: '细韧爽滑', content: '细面爽滑，汤拌皆宜', icon: 'noodle' },
      { title: '多场景适用', content: '早餐、夜宵、家庭正餐都适合', icon: 'breakfast' },
      { title: '家庭常备', content: '筒装 1kg，适合家庭囤货', icon: 'family' },
      { title: '百搭做法', content: '清汤、红油、葱油、打卤都好搭', icon: 'soup' }
    ],
    ingredients: '小麦粉、食用盐',
    taste: '口感细韧爽滑，久煮不浑',
    cookingMethod: '水开后下面，煮3-4分钟即可',
    storageMethod: '阴凉干燥处保存，开封后请尽快食用',
    deliveryInfo: '下单后1-3天内发货，全国大部分地区包邮',
    recommendedRecipes: [
      { title: '清汤面', description: '简单清爽，保留面条本味', icon: 'soup', suitableProducts: ['经典红标'] },
      { title: '葱油拌面', description: '葱香浓郁，面条爽滑入味', icon: 'mix', suitableProducts: ['经典红标', '鸡蛋挂面'] },
      { title: '番茄鸡蛋面', description: '酸甜可口，营养均衡', icon: 'bowl', suitableProducts: ['经典红标', '鸡蛋挂面'] },
      { title: '臊子面', description: '臊子鲜香，面条劲道', icon: 'cooking', suitableProducts: ['经典红标', '担担挂面'] }
    ]
  },
  {
    id: 2,
    name: '花想容鸡蛋挂面',
    shortName: '鸡蛋挂面',
    price: 15.9,
    originalPrice: 22.9,
    category: '细面系列',
    description: '添加新鲜蛋液，营养丰富，口感更爽滑。',
    specifications: '500g/筒',
    stock: 80,
    sales: 1234,
    isFeatured: false,
    tags: ['营养', '细面'],
    status: 'in_stock',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=egg%20noodles%20package%20yellow%20design&image_size=square_hd'
    ],
    sellingPoints: [
      { title: '鲜蛋添加', content: '每筒添加新鲜鸡蛋液', icon: 'quality' },
      { title: '营养均衡', content: '蛋白质含量丰富', icon: 'breakfast' },
      { title: '口感细腻', content: '蛋香浓郁，面条更爽滑', icon: 'noodle' }
    ],
    ingredients: '小麦粉、鸡蛋液、食用盐',
    taste: '蛋香浓郁，口感细腻爽滑',
    cookingMethod: '水开后下面，煮3-4分钟即可',
    storageMethod: '阴凉干燥处保存',
    deliveryInfo: '下单后1-3天内发货',
    recommendedRecipes: [
      { title: '番茄鸡蛋面', description: '酸甜可口，营养均衡', icon: 'bowl', suitableProducts: ['鸡蛋挂面'] },
      { title: '葱油拌面', description: '葱香浓郁，面条爽滑入味', icon: 'mix', suitableProducts: ['鸡蛋挂面'] }
    ]
  },
  {
    id: 3,
    name: '花想容强筋挂面',
    shortName: '强筋挂面',
    price: 17.9,
    originalPrice: 24.9,
    category: '细面系列',
    description: '高筋小麦粉制作，口感更劲道，久煮不烂。',
    specifications: '500g/筒',
    stock: 70,
    sales: 987,
    isFeatured: false,
    tags: ['劲道', '耐煮'],
    status: 'in_stock',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=strong%20gluten%20noodles%20package%20blue%20design&image_size=square_hd'
    ],
    sellingPoints: [
      { title: '高筋配方', content: '精选高筋小麦粉', icon: 'quality' },
      { title: '久煮不烂', content: '口感劲道，耐煮性好', icon: 'clock' },
      { title: '适合拌面', content: '挂汁能力强，拌面更香', icon: 'mix' }
    ],
    ingredients: '高筋小麦粉、食用盐',
    taste: '口感劲道有嚼劲',
    cookingMethod: '水开后下面，煮4-5分钟',
    storageMethod: '阴凉干燥处保存',
    deliveryInfo: '下单后1-3天内发货',
    recommendedRecipes: [
      { title: '炸酱面', description: '酱香浓郁，面条劲道', icon: 'cooking', suitableProducts: ['强筋挂面'] },
      { title: '臊子面', description: '臊子鲜香，面条入味', icon: 'soup', suitableProducts: ['强筋挂面', '担担挂面'] }
    ]
  },
  {
    id: 4,
    name: '花想容担担挂面',
    shortName: '担担挂面',
    price: 18.9,
    originalPrice: 25.9,
    category: '风味系列',
    description: '适合做担担面、麻辣小面，香辣开胃。',
    specifications: '500g/筒',
    stock: 65,
    sales: 654,
    isFeatured: false,
    tags: ['风味', '麻辣'],
    status: 'in_stock',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=spicy%20noodles%20package%20orange%20design&image_size=square_hd'
    ],
    sellingPoints: [
      { title: '风味十足', content: '适合麻辣、酸辣做法', icon: 'hot' },
      { title: '挂汁性好', content: '能充分吸收汤汁味道', icon: 'soup' },
      { title: '口感适中', content: '不软不硬，刚刚好', icon: 'quality' }
    ],
    ingredients: '小麦粉、食用盐',
    taste: '口感适中，挂汁性好',
    cookingMethod: '水开后下面，煮3-4分钟',
    storageMethod: '阴凉干燥处保存',
    deliveryInfo: '下单后1-3天内发货',
    recommendedRecipes: [
      { title: '担担面', description: '香辣开胃，风味十足', icon: 'cooking', suitableProducts: ['担担挂面'] },
      { title: '麻辣小面', description: '麻辣鲜香，过瘾解馋', icon: 'hot', suitableProducts: ['担担挂面'] }
    ]
  },
  {
    id: 5,
    name: '花想容宽宽挂面',
    shortName: '宽宽挂面',
    price: 16.9,
    originalPrice: 23.9,
    category: '家庭常备',
    description: '宽面条更入味，适合拌面、油泼面、烩面。',
    specifications: '500g/筒',
    stock: 75,
    sales: 765,
    isFeatured: false,
    tags: ['劲道', '宽面'],
    status: 'in_stock',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wide%20noodles%20package%20brown%20paper&image_size=square_hd'
    ],
    sellingPoints: [
      { title: '宽面设计', content: '8mm宽面，挂汁更多', icon: 'noodle' },
      { title: '劲道耐煮', content: '适合多种烹饪方式', icon: 'quality' },
      { title: '多做法适用', content: '油泼、烩面、拌面都适合', icon: 'cooking' }
    ],
    ingredients: '小麦粉、食用盐',
    taste: '口感劲道，挂汁性好',
    cookingMethod: '水开后下面，煮4-5分钟',
    storageMethod: '阴凉干燥处保存',
    deliveryInfo: '下单后1-3天内发货',
    recommendedRecipes: [
      { title: '油泼面', description: '热油泼香，面条劲道', icon: 'cooking', suitableProducts: ['宽宽挂面'] },
      { title: '烩面', description: '汤鲜面宽，暖身暖胃', icon: 'soup', suitableProducts: ['宽宽挂面'] }
    ]
  }
]

export const mockCategories = [
  { id: 'all', name: '全部', icon: 'products' },
  { id: '主推经典', name: '主推经典', icon: 'featured' },
  { id: '细面系列', name: '细面系列', icon: 'noodle' },
  { id: '风味系列', name: '风味系列', icon: 'hot' },
  { id: '家庭常备', name: '家庭常备', icon: 'family' },
  { id: '礼盒组合', name: '礼盒/组合', icon: 'gift' }
]

export const mockReviews = [
  {
    id: 1,
    userName: '张女士',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20portrait&image_size=square',
    rating: 5,
    content: '面条很劲道，家人都爱吃，已经回购多次了！红标款是我们家的常备。',
    date: '2024-01-15'
  },
  {
    id: 2,
    userName: '李先生',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20portrait&image_size=square',
    rating: 5,
    content: '红标款确实不错，细而不烂，煮汤拌面都合适。早餐煮一碗，省事又好吃。',
    date: '2024-01-10'
  },
  {
    id: 3,
    userName: '王阿姨',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20portrait&image_size=square',
    rating: 5,
    content: '给孙子孙女煮都爱吃，口感稳定，放心买。筒装也方便存放，囤了好几筒。',
    date: '2024-01-05'
  }
]

export const mockBrandStory = {
  title: '关于花想容',
  brandConcept: '花想容希望把一把家常挂面做得更认真。它不是复杂的餐食，也不是短暂流行的零食，而是可以被反复放进日常餐桌的一份安心选择。',
  productConcepts: [
    { title: '适合家庭常备', icon: 'family', content: '简单但认真地吃一餐' },
    { title: '适合多种家常做法', icon: 'noodle', content: '汤面、拌面、打卤面都好搭' },
    { title: '适合早餐、夜宵和正餐', icon: 'breakfast', content: '早餐快煮，夜宵暖心，正餐放心' },
    { title: '简单但认真', icon: 'quality', content: '用心做好每一根面条' }
  ],
  scenes: [
    { title: '一个人的快手早餐', icon: 'breakfast', description: '10分钟煮好一碗面，元气满满开始新的一天' },
    { title: '一家人的晚餐汤面', icon: 'family', description: '热汤暖面，一家人围坐餐桌的温馨时刻' },
    { title: '忙碌工作日的夜宵', icon: 'clock', description: '加班晚归，一碗热面抚慰疲惫' },
    { title: '节日走亲访友的伴手礼', icon: 'gift', description: '一份简单实在的心意，送给在乎的人' }
  ],
  sections: [
    {
      title: '品牌初衷',
      content: '花想容品牌创立于江南水乡，致力于为每个家庭提供一碗放心、美味的挂面。我们相信，好的食材不需要复杂的调味，自然的本味最动人。'
    },
    {
      title: '匠心工艺',
      content: '传承传统制面工艺，结合现代品控标准，每一根面条都经过多道工序精心制作，确保口感与品质的始终如一。'
    },
    {
      title: '品质承诺',
      content: '从原料到成品，严格把控每一个环节。花想容，让您每一餐都吃得安心、吃得舒心。'
    }
  ]
}

export const mockContactInfo = {
  phone: '400-888-8888',
  wechat: 'huaxiangrong_service',
  serviceTime: '周一至周日 9:00-21:00',
  address: '某某省某某市某某区某某路888号'
}

export const mockFAQs = [
  { question: '如何下单？', answer: '可以在公众号商城直接下单，或添加客服微信确认订单。' },
  { question: '如何付款？', answer: '提交订单后，客服会与您联系确认付款方式。' },
  { question: '多久发货？', answer: '通常下单后1-3天内发货，具体以客服确认为准。' },
  { question: '是否支持团购？', answer: '支持团购，请联系客服了解团购优惠。' },
  { question: '是否支持礼盒/组合装？', answer: '支持礼盒和组合装，可咨询客服了解详情。' }
]

export const mockRecipes = [
  { id: 1, title: '清汤面', description: '简单清爽，保留面条本味', icon: 'soup', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clear%20soup%20noodles%20bowl&image_size=square_hd' },
  { id: 2, title: '葱油拌面', description: '葱香浓郁，面条爽滑入味', icon: 'mix', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=scallion%20oil%20noodles%20bowl&image_size=square_hd' },
  { id: 3, title: '番茄鸡蛋面', description: '酸甜可口，营养均衡', icon: 'bowl', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tomato%20egg%20noodles%20bowl&image_size=square_hd' },
  { id: 4, title: '臊子面', description: '臊子鲜香，面条劲道', icon: 'cooking', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minced%20meat%20noodles%20bowl&image_size=square_hd' }
]

export const mockHomeReasons = [
  { icon: 'clock', title: '早餐快煮', desc: '省时省心，10分钟搞定' },
  { icon: 'noodle', title: '汤面、拌面、打卤面', desc: '各种做法都好搭' },
  { icon: 'family', title: '筒装收纳', desc: '适合家庭囤货' },
  { icon: 'breakfast', title: '细面爽滑', desc: '老少皆宜' }
]

let orders = []

export const mockOrders = orders

export const createMockOrder = (orderData) => {
  const orderId = 'HXR' + Date.now()
  const order = {
    orderId,
    items: orderData.items,
    customerName: orderData.customerName,
    phone: orderData.phone,
    address: orderData.address,
    remark: orderData.remark,
    totalAmount: orderData.totalAmount,
    orderStatus: 'pending_confirm',
    paymentStatus: 'manual_confirm',
    createdAt: new Date().toISOString()
  }
  orders.push(order)
  return order
}

export const getMockOrderById = (orderId) => {
  return orders.find(o => o.orderId === orderId)
}
