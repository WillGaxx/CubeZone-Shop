// products.js — CubeZone Shop Full Product List (20 items)

const products = [


  {
    id: 1,
    name: "GAN 356 RS",
    slug: "gan-356-rs",
    price: 389,
    oldPrice: 459,
    image: "img/gan356rs.jpg",
    images: [
      "img/products/3x3-beginner-main.jpg",
      "img/products/3x3-beginner-side.jpg",
      "img/products/3x3-beginner-angle.jpg"
    ],
    category: "3x3",
    brand: "GAN",
    difficulty: "เริ่มต้น–กลาง",
    size: "56 มม.",
    stock: 20,
    shortDescription: "คิวบ์สุดคุ้มของ GAN หมุนลื่น นิ่ง เหมาะมือใหม่",
    description: `
      GAN 356 RS เป็นคิวบ์ยอดนิยมสำหรับผู้เริ่มต้นและผู้เล่นทั่วไป
      ใช้ระบบ Honeycomb ทำให้กระจายลูปได้ดี หมุนลื่นไม่สะดุด
    `,
    tags: ["3x3", "GAN", "beginner"],
    isFeatured: true
  },


  {
    id: 2,
    name: "GAN V100 MagLev Speed Cube",
    slug: "gan-v100-maglev",
    price: 1290,
    oldPrice: 1450,
    image: "img/ganv100-maglev.jpg",
    images: [
      "img/products/3x3-speed-main.jpg",
      "img/products/3x3-speed-core.jpg"
    ],
    category: "3x3",
    brand: "GAN",
    difficulty: "แข่งขัน",
    size: "55 มม.",
    stock: 15,
    shortDescription: "MagLev สุดลื่น น้ำหนักเบา ควบคุมง่ายมาก",
    description: `
      GAN V100 MagLev ใช้ระบบแม่เหล็กแทนสปริงเพื่อลดแรงเสียดทาน
      ให้ความเร็วสูง และยังควบคุมง่ายเหมาะสำหรับงานแข่งขัน
    `,
    tags: ["3x3", "GAN", "maglev"],
    isFeatured: true
  },


  {
    id: 3,
    name: "QiYi Warrior S 2x2",
    slug: "qiyi-2x2-warrior-s",
    price: 129,
    oldPrice: 149,
    image: "img/qiyi-warrior-2x2-magnetic.jpg",
    images: ["img/products/qiyi2x2-main.jpg"],
    category: "2x2",
    brand: "QiYi",
    difficulty: "เริ่มต้น",
    size: "50 มม.",
    stock: 25,
    shortDescription: "2x2 ราคาคุ้มมาก หมุนลื่น เหมาะสำหรับผู้เริ่มต้น",
    description: `
      Warrior S 2x2 เป็นของ QiYi ที่มีความลื่นและทนทาน
      เหมาะสำหรับฝึกพื้นฐานและเล่นทั่วไป
    `,
    tags: ["2x2", "QiYi", "beginner"],
    isFeatured: false
  },


  {
    id: 4,
    name: "MoYu Meilong 4x4",
    slug: "moyu-meilong-4x4",
    price: 299,
    oldPrice: 359,
    image: "img/MoYuMeilong4x4.jpg",
    images: ["img/products/meilong4x4-main.jpg"],
    category: "4x4",
    brand: "MoYu",
    difficulty: "กลาง",
    size: "60 มม.",
    stock: 15,
    shortDescription: "4x4 ยอดนิยม คุ้มค่า ลื่น และควบคุมง่าย",
    description: `
      Meilong 4x4 เป็นรุ่นเริ่มต้นที่ดีมาก หมุนลื่น น้ำหนักกำลังดี
      เป็นตัวเลือกอันดับหนึ่งสำหรับคนหัดเล่น 4x4
    `,
    tags: ["4x4", "MoYu"],
    isFeatured: false
  },

  {
    id: 5,
    name: "QiYi MS Pyraminx Magnetic",
    slug: "qiyi-ms-pyraminx",
    price: 199,
    oldPrice: 239,
    image: "img/QiYiMSPyraminxMagnetic.jpg",
    images: ["img/products/pyraminx-main.jpg"],
    category: "Pyraminx",
    brand: "QiYi",
    difficulty: "เริ่มต้น",
    size: "มาตรฐานแข่งขัน",
    stock: 18,
    shortDescription: "Pyraminx แม่เหล็กสุดคุ้ม หมุนเนียน ควบคุมง่าย",
    description: `
      Pyraminx รุ่น MS ของ QiYi ให้น้ำหนักเบาและแรงดูดกำลังดี
      เหมาะสำหรับมือใหม่จนถึงระดับแข่งขัน
    `,
    tags: ["pyraminx", "QiYi", "magnetic"],
    isFeatured: false
  },

  {
    id: 6,
    name: "MoYu RS3M 2020 (Magnetic)",
    slug: "moyu-rs3m-2020",
    price: 259,
    oldPrice: 329,
    image: "img/MoYuRS3M2020(Magnetic).jpg",
    images: ["img/products/rs3m-main.jpg"],
    category: "3x3",
    brand: "MoYu",
    difficulty: "แข่งขัน",
    size: "56 มม.",
    stock: 30,
    shortDescription: "รุ่นขายดีที่สุดในโลก ราคาถูก คุณภาพเกินราคา",
    description: `
      RS3M 2020 เป็นคิวบ์แม่เหล็กราคาประหยัดที่ดีที่สุด 
      หมุนลื่น ควบคุมง่าย และใช้ฝึกแข่งขันได้จริง
    `,
    tags: ["3x3", "MoYu", "magnetic"],
    isFeatured: true
  },

  {
    id: 7,
    name: "MoYu RS3M 2021 MagLev",
    slug: "moyu-rs3m-2021-maglev",
    price: 359,
    oldPrice: 399,
    image: "img/MoYuRS3M2021MagLev.jpg",
    images: ["img/products/rs3m2021-main.jpg"],
    category: "3x3",
    brand: "MoYu",
    difficulty: "แข่งขัน",
    size: "56 มม.",
    stock: 22,
    shortDescription: "MagLev รุ่นอัปเกรด หมุนเร็วขึ้น ลื่นขึ้น",
    description: `
      ระบบ MagLev ช่วยให้หมุนเร็วขึ้นและลดเสียงเสียดทาน
      เป็นรุ่น RS3M ที่ดีที่สุดสำหรับงานแข่ง
    `,
    tags: ["3x3", "MoYu", "maglev"],
    isFeatured: false
  },

  {
    id: 8,
    name: "QiYi Warrior W 3x3",
    slug: "qiyi-warrior-w",
    price: 89,
    oldPrice: 129,
    image: "img/QiYiWarriorW3x3.jpg",
    images: ["img/products/warriorw-main.jpg"],
    category: "3x3",
    brand: "QiYi",
    difficulty: "เริ่มต้น",
    size: "56 มม.",
    stock: 40,
    shortDescription: "คิวบ์ราคาถูก คุณภาพดี ลื่นและทนมาก",
    description: `
      Warrior W คือคิวบ์สำหรับผู้เริ่มต้นที่ดีที่สุดรุ่นหนึ่ง
      เล่นง่าย ควบคุมดี และทนทานมาก
    `,
    tags: ["3x3", "QiYi", "beginner"],
    isFeatured: true
  },

  {
    id: 9,
    name: "QiYi MS 3x3 Magnetic",
    slug: "qiyi-ms-3x3",
    price: 229,
    oldPrice: 269,
    image: "img/QiYiMS3x3Magnetic.jpg",
    images: ["img/products/qiyi-ms-main.jpg"],
    category: "3x3",
    brand: "QiYi",
    difficulty: "แข่งขัน",
    size: "56 มม.",
    stock: 18,
    shortDescription: "MS Series คุณภาพคุ้มค่า หมุนดี แม่เหล็กแน่น",
    description: `
      QiYi MS 3x3 เป็นคิวบ์แม่เหล็กน้ำหนักเบา
      หมุนลื่นและคุมทิศทางง่าย เหมาะกับผู้เล่นแข่งขัน
    `,
    tags: ["3x3", "QiYi", "magnetic"],
    isFeatured: false
  },

  {
    id: 10,
    name: "GAN 11 M Pro UV",
    slug: "gan-11m-pro-uv",
    price: 2290,
    oldPrice: 2490,
    image: "img/GAN11MProUV.jpg",
    images: ["img/products/gan11mpro-main.jpg"],
    category: "3x3",
    brand: "GAN",
    difficulty: "แข่งขันระดับสูง",
    size: "56 มม.",
    stock: 8,
    shortDescription: "เรือธงของ GAN ลื่น เบา แม่นยำสุดยอด",
    description: `
      GAN 11 M Pro เป็นคิวบ์ระดับแข่งขันตัวท็อปของ GAN
      ระบบแม่เหล็กปรับได้ ลื่นมาก และแม่นยำสุดๆ
    `,
    tags: ["3x3", "GAN", "premium"],
    isFeatured: true
  },

  {
    id: 11,
    name: "GAN 12 MagLev UV",
    slug: "gan-12-maglev",
    price: 2690,
    oldPrice: 2890,
    image: "img/GAN12MagLevUV.jpg",
    images: ["img/products/gan12-main.jpg"],
    category: "3x3",
    brand: "GAN",
    difficulty: "แข่งขันระดับสูงสุด",
    size: "56 มม.",
    stock: 6,
    shortDescription: "ระบบ MagLev + Core 2.0 ลื่นที่สุดเท่าที่ GAN เคยทำ",
    description: `
      GAN 12 MagLev คือคิวบ์ที่ลื่นที่สุดของ GAN 
      ด้วยระบบ MagLev + แม่เหล็กแกน ทำให้การหมุนแม่นและเร็วมาก
    `,
    tags: ["3x3", "GAN", "premium", "maglev"],
    isFeatured: false
  },

  {
    id: 12,
    name: "MoYu AoLong V2",
    slug: "moyu-aolong-v2",
    price: 199,
    oldPrice: 259,
    image: "img/MoYuAoLongV2.jpg",
    images: ["img/products/aolongv2-main.jpg"],
    category: "3x3",
    brand: "MoYu",
    difficulty: "กลาง",
    size: "57 มม.",
    stock: 25,
    shortDescription: "คิวบ์ในตำนาน หมุนหนึบ ควบคุมง่าย",
    description: `
      AoLong V2 เป็นคิวบ์คุณภาพสูงที่แข่งขันได้ดีมาก 
      เคยเป็นตัวเลือกของนักแข่งระดับโลก
    `,
    tags: ["3x3", "MoYu", "classic"],
    isFeatured: false
  },

  {
    id: 13,
    name: "QiYi Valk 3",
    slug: "qiyi-valk-3",
    price: 1090,
    oldPrice: 1290,
    image: "img/QiYiValk3.jpg",
    images: ["img/products/valk3-main.jpg"],
    category: "3x3",
    brand: "QiYi",
    difficulty: "แข่งขัน",
    size: "55.5 มม.",
    stock: 10,
    shortDescription: "คิวบ์ระดับตำนาน หนึ่งในรุ่นที่ดีที่สุด",
    description: `
      Valk 3 ขึ้นชื่อเรื่องความนิ่งและความแม่นยำ 
      เคยใช้ทำลายสถิติโลกหลายครั้ง
    `,
    tags: ["3x3", "QiYi", "premium"],
    isFeatured: true
  },

  {
    id: 14,
    name: "MoYu Meilong 4x4 M (Magnetic)",
    slug: "moyu-meilong-4x4-m",
    price: 359,
    oldPrice: 399,
    image: "img/MoYuMeilong4x4M(Magnetic).jpg",
    images: ["img/products/meilong4x4-main.jpg"],
    category: "4x4",
    brand: "MoYu",
    difficulty: "กลาง–แข่งขัน",
    size: "60 มม.",
    stock: 20,
    shortDescription: "4x4 แม่เหล็ก ราคาคุ้มที่สุด หมุนลื่นมาก",
    description: `
      Meilong 4x4 M ให้แรงดูดแม่เหล็กกำลังดี หมุนเสถียร ไม่ค้างง่าย
    `,
    tags: ["4x4", "MoYu", "magnetic"],
    isFeatured: false
  },

  {
    id: 15,
    name: "QiYi MS 4x4 Magnetic",
    slug: "qiyi-ms-4x4",
    price: 390,
    oldPrice: 450,
    image: "img/QiYiMS4x4Magnetic.jpg",
    images: ["img/products/qiyi-ms4x4-main.jpg"],
    category: "4x4",
    brand: "QiYi",
    difficulty: "แข่งขัน",
    size: "60 มม.",
    stock: 12,
    shortDescription: "4x4 สุดลื่นในราคาประหยัด เหมาะสำหรับแข่ง",
    description: `
      MS 4x4 ให้แรงแม่เหล็กนิ่งมาก หมุนเร็วและควบคุมง่าย
    `,
    tags: ["4x4", "QiYi", "magnetic"],
    isFeatured: false
  },

  {
    id: 16,
    name: "MoYu Meilong 5x5",
    slug: "moyu-meilong-5x5",
    price: 429,
    oldPrice: 490,
    image: "img/MoYuMeilong5x5.jpg",
    images: ["img/products/meilong5x5-main.jpg"],
    category: "5x5",
    brand: "MoYu",
    difficulty: "ยาก",
    size: "62 มม.",
    stock: 15,
    shortDescription: "5x5 ราคาประหยัด หมุนลื่น ไม่ค้างง่าย",
    description: `
      Meilong 5x5 เหมาะสำหรับผู้เริ่มเล่น Big Cube
      หมุนลื่น น้ำหนักเบา และเล่นสนุกมาก
    `,
    tags: ["5x5", "MoYu"],
    isFeatured: false
  },

  {
    id: 17,
    name: "YJ MGC 5x5 Magnetic",
    slug: "yj-mgc-5x5",
    price: 1190,
    oldPrice: 1290,
    image: "img/YJMGC5x5Magnetic.jpg",
    images: ["img/products/mgc5x5-main.jpg"],
    category: "5x5",
    brand: "YJ",
    difficulty: "แข่งขัน",
    size: "62 มม.",
    stock: 8,
    shortDescription: "หนึ่งใน 5x5 ที่ดีที่สุด หมุนลื่น เสถียรระดับแข่งขัน",
    description: `
      MGC 5x5 คือคิวบ์ระดับแข่งขันที่มีเสถียรภาพสูงมาก
      แรงดูดสม่ำเสมอ หมุนเร็ว และไม่ค้างง่าย
    `,
    tags: ["5x5", "YJ", "magnetic"],
    isFeatured: true
  },

  {
    id: 18,
    name: "Speed Cube Set (2x2 + 3x3)",
    slug: "speedcube-set-2x2-3x3",
    price: 279,
    oldPrice: 329,
    image: "img/SpeedCubeSet(2x2 + 3x3).jpg",
    images: ["img/products/set-2x2-3x3-main.jpg"],
    category: "ชุดเซ็ต",
    brand: "MoYu",
    difficulty: "เริ่มต้น–กลาง",
    size: "2x2 + 3x3",
    stock: 12,
    shortDescription: "ชุดสุดคุ้มสำหรับเริ่มต้นเล่นรูบิค",
    description: `
      ชุดเซ็ตประกอบด้วย 2x2 และ 3x3 คุณภาพดี หมุนลื่น
      เหมาะซื้อเป็นของขวัญหรือเริ่มต้นจริงจัง
    `,
    tags: ["set", "MoYu"],
    isFeatured: false
  },

  {
    id: 19,
    name: "QiYi MS 2x2 Magnetic",
    slug: "qiyi-ms-2x2",
    price: 159,
    oldPrice: 199,
    image: "img/QiYiMS2x2Magnetic.jpg",
    images: ["img/products/qiyi2x2ms-main.jpg"],
    category: "2x2",
    brand: "QiYi",
    difficulty: "เริ่มต้น–แข่งขัน",
    size: "50 มม.",
    stock: 18,
    shortDescription: "2x2 แม่เหล็ก หมุนลื่น น้ำหนักดีมาก",
    description: `
      MS 2x2 ให้ความรู้สึกหมุนที่ลื่นและนิ่ง แม่เหล็กกำลังดี 
      เป็นตัวเลือกที่คุ้มมากสำหรับฝึกแข่ง
    `,
    tags: ["2x2", "QiYi", "magnetic"],
    isFeatured: false
  },

  {
    id: 20,
    name: "GAN Monster Go 3x3 (Beginner)",
    slug: "gan-monster-go-3x3",
    price: 249,
    oldPrice: 299,
    image: "img/GANMonsterGo3x3(Beginner).jpg",
    images: ["img/products/monstergo-main.jpg"],
    category: "3x3",
    brand: "GAN",
    difficulty: "เริ่มต้น",
    size: "56 มม.",
    stock: 20,
    shortDescription: "คิวบ์ราคาประหยัดจาก GAN เหมาะกับผู้เริ่มต้นมาก",
    description: `
      Monster Go คือซีรีส์ราคาประหยัดของ GAN ให้สัมผัสลื่นและนิ่ง 
      คุณภาพดีเกินราคา เหมาะสำหรับมือใหม่ที่อยากเริ่มเล่น Speed Cube
    `,
    tags: ["3x3", "GAN", "beginner"],
    isFeatured: true
  },

  {
    id: 21,
    name: "YJ MGC 2x2 (Magnetic)",
    slug: "yj-mgc-2x2-magnetic",
    price: 385,
    oldPrice: 420,
    image: "img/YJMGC2x2(Magnetic).jpg",
    images: ["img/YJMGC2x2(Magnetic).jpg"],
    category: "2x2",
    brand: "YJ",
    difficulty: "เริ่มต้น",
    size: "50 มม.",
    stock: 20,
    shortDescription: "2x2 แม่เหล็กยอดนิยมจาก YJ คุ้มค่า เหมาะกับผู้เริ่มต้นและสายสปีด",
    description: `
      YJ MGC 2x2 เป็นคิวบ์แม่เหล็กที่ได้รับความนิยมสูง หมุนลื่น ควบคุมง่าย
      เหมาะทั้งผู้เริ่มต้นที่อยากได้คิวบ์คุณภาพดี และผู้เล่นสปีดที่ต้องการความคุ้มค่า
    `,
    tags: ["2x2", "YJ", "magnetic", "beginner"],
    isFeatured: true
  },

  {
    id: 22,
    name: "YJ MGC 4x4 (Magnetic)",
    slug: "yj-mgc-4x4-magnetic",
    price: 640,
    oldPrice: 700,
    image: "img/YJMGC4x4(Magnetic).jpg",
    images: ["img/YJMGC4x4(Magnetic).jpg"],
    category: "4x4",
    brand: "YJ",
    difficulty: "เริ่มต้น",
    size: "60 มม.",
    stock: 20,
    shortDescription: "4x4 แม่เหล็กคุ้มค่า ลื่น คุมง่าย เหมาะเริ่มเล่น 4x4",
    description: `
      YJ MGC 4x4 เป็นคิวบ์แม่เหล็กที่บาลานซ์ดี หมุนลื่นและเสถียร
      เหมาะสำหรับผู้เริ่มต้น 4x4 ไปจนถึงผู้เล่นที่ต้องการรุ่นคุ้มค่าไว้ฝึกซ้อม
    `,
    tags: ["4x4", "YJ", "magnetic", "beginner"],
    isFeatured: true
  },

  {
    id: 23,
    name: "YJ MGC Elite 3x3 V2 (Magnetic)",
    slug: "yj-mgc-elite-3x3-v2-magnetic",
    price: 640,
    oldPrice: 700,
    image: "img/YJMGCElite3x3V2(Magnetic).jpg",
    images: ["img/YJMGCElite3x3V2(Magnetic).jpg"],
    category: "3x3",
    brand: "YJ",
    difficulty: "เริ่มต้น",
    size: "55.5 มม.",
    stock: 20,
    shortDescription: "3x3 แม่เหล็กรุ่น Elite ของ YJ ฟีลนิ่ง คุมง่าย เหมาะฝึกสปีด",
    description: `
      YJ MGC Elite 3x3 V2 เป็นคิวบ์แม่เหล็กที่เน้นความนิ่งและการควบคุม
      เหมาะสำหรับผู้เริ่มต้นที่จริงจังกับการฝึกสปีด และผู้เล่นที่ชอบฟีลคุมง่าย
    `,
    tags: ["3x3", "YJ", "magnetic", "beginner"],
    isFeatured: true
  },

  {
    id: 24,
    name: "YJ MGC Elite 2x2 (Magnetic)",
    slug: "yj-mgc-elite-2x2-magnetic",
    price: 670,
    oldPrice: 740,
    image: "img/YJMGCElite2x2(Magnetic).jpg",
    images: ["img/YJMGCElite2x2(Magnetic).jpg"],
    category: "2x2",
    brand: "YJ",
    difficulty: "เริ่มต้น",
    size: "51 มม.",
    stock: 20,
    shortDescription: "2x2 Elite แม่เหล็ก ควบคุมดี ฟีลแน่น เหมาะฝึกทำเวลา",
    description: `
      YJ MGC Elite 2x2 เป็นรุ่นที่เน้นความเสถียรและการควบคุม
      เหมาะสำหรับผู้ที่อยากอัปเกรดจากคิวบ์เริ่มต้นไปสู่การฝึกสปีดอย่างจริงจัง
    `,
    tags: ["2x2", "YJ", "magnetic", "beginner"],
    isFeatured: true
  },

  {
    id: 25,
    name: "X-Man Hong 5x5 (Magnetic, Ball-Core, UV Coated)",
    slug: "xman-hong-5x5-magnetic-ballcore-uv",
    price: 1200,
    oldPrice: 1550,
    image: "img/X-ManHong5x5.jpg",
    images: ["img/X-ManHong5x5.jpg"],
    category: "5x5",
    brand: "X-Man Design",
    difficulty: "ขั้นสูง",
    size: "61 มม.",
    stock: 20,
    shortDescription: "5x5 ระดับแข่งขัน มีแม่เหล็ก + Ball-Core พร้อมผิว UV จับกระชับ",
    description: `
      X-Man Hong 5x5 เป็นคิวบ์สำหรับสายสปีดที่ต้องการความนิ่งและการควบคุมสูง
      มาพร้อมระบบแม่เหล็กและ Ball-Core ช่วยให้การหมุนแม่นยำ และผิว UV ช่วยกันลื่น
    `,
    tags: ["5x5", "X-Man", "magnetic", "ball-core", "uv", "advanced"],
    isFeatured: true
  },

  {
    id: 26,
    name: "X-Man Tornado 3x3 V4 Flagship (Magnetic, Ball-Core)",
    slug: "xman-tornado-3x3-v4-flagship-magnetic-ballcore",
    price: 1150,
    oldPrice: 1300,
    image: "img/X-manTornado3x3v4.jpg",
    images: ["img/X-manTornado3x3v4.jpg"],
    category: "3x3",
    brand: "X-Man Design",
    difficulty: "ขั้นสูง",
    size: "55.5 มม.",
    stock: 20,
    shortDescription: "3x3 เรือธงสายสปีด ฟีลคุมง่าย เสถียร เหมาะทำเวลา",
    description: `
      X-Man Tornado V4 Flagship เป็นคิวบ์ 3x3 สายสปีดที่เน้นความเสถียรและการควบคุม
      มีระบบแม่เหล็กและ Ball-Core ช่วยให้เลเยอร์เข้าที่ดี เหมาะสำหรับผู้เล่นที่ต้องการทำเวลา
    `,
    tags: ["3x3", "X-Man", "magnetic", "ball-core", "advanced"],
    isFeatured: true
  },

  {
    id: 27,
    name: "X-Man Wingy Skewb V2 (Magnetic)",
    slug: "xman-wingy-skewb-v2-magnetic",
    price: 740,
    oldPrice: 800,
    image: "img/x-man-wingy-skewb-v2.jpg",
    images: ["img/x-man-wingy-skewb-v2.jpg"],
    category: "Skewb",
    brand: "X-Man Design",
    difficulty: "เริ่มต้น",
    size: "56 มม.",
    stock: 20,
    shortDescription: "Skewb แม่เหล็กยอดนิยม หมุนลื่น คุมง่าย เหมาะเริ่มต้นและฝึกสปีด",
    description: `
      X-Man Wingy Skewb V2 เป็นสกิวบ์แม่เหล็กที่หมุนลื่นและควบคุมง่าย
      เหมาะสำหรับผู้เริ่มต้นที่อยากเล่น Skewb และผู้เล่นที่ต้องการความเสถียรในการทำเวลา
    `,
    tags: ["skewb", "X-Man", "magnetic", "beginner"],
    isFeatured: true
  },

  {
    id: 28,
    name: "X-Man Spark 7x7 V2 (Magnetic, Ball-Core)",
    slug: "xman-spark-7x7-v2-magnetic-ballcore",
    price: 1740,
    oldPrice: 1900,
    image: "img/X-ManSpark7x7V2.jpg",
    images: ["img/X-ManSpark7x7V2.jpg"],
    category: "7x7",
    brand: "X-Man Design",
    difficulty: "ขั้นสูง",
    size: "67 มม.",
    stock: 20,
    shortDescription: "7x7 สายสปีด เสถียร มีแม่เหล็ก + Ball-Core เหมาะฝึกทำเวลา",
    description: `
      X-Man Spark 7x7 V2 เป็นคิวบ์ใหญ่สำหรับสายสปีดที่ต้องการความนิ่งและความแม่นยำ
      มาพร้อมระบบแม่เหล็กและ Ball-Core ช่วยเพิ่มความเสถียร เหมาะสำหรับผู้เล่นที่เน้นทำเวลา
    `,
    tags: ["7x7", "X-Man", "magnetic", "ball-core", "advanced"],
    isFeatured: true
  },

  {
    id: 29,
    name: "X-Man Tornado 3x3 V3 Pioneer",
    slug: "xman-tornado-3x3-v3-pioneer-magnetic-uv",
    price: 1450,
    oldPrice: 1590,
    image: "img/x-mantornado-3x3-v3-pioneer.jpg",
    images: ["img/xman-tornado-v3-pioneer-uv.jpg"],
    category: "3x3",
    brand: "X-Man Design",
    difficulty: "แข่งขันระดับสูง",
    size: "55.5 มม.",
    stock: 12,
    shortDescription: "Tornado V3 รุ่นยอดนิยม ฟีลคุมง่าย + ผิว UV จับกระชับ",
    description: `
      X-Man Tornado V3 Pioneer เป็นรุ่นที่เน้นความนิ่งและการควบคุม
      เหมาะสำหรับผู้เล่นที่ต้องการคิวบ์ระดับแข่งขัน ผิว UV ช่วยกันลื่นระหว่างทำเวลา
    `,
    tags: ["3x3", "X-Man", "magnetic", "uv", "premium"],
    isFeatured: true
  },


  {
    id: 30,
    name: "DaYan TengYun 3x3 V2 (Magnetic)",
    slug: "dayan-tengyun-3x3-v2-magnetic",
    price: 890,
    oldPrice: 990,
    image: "img/DaYanTengYunV2Stickerless.jpg",
    images: ["img/dayan-tengyun-v2.jpg"],
    category: "3x3",
    brand: "DaYan",
    difficulty: "แข่งขัน",
    size: "55.5 มม.",
    stock: 15,
    shortDescription: "3x3 ฟีลนุ่ม เสียงเงียบ ควบคุมง่าย เหมาะทำเวลา",
    description: `
      DaYan TengYun V2 เป็นคิวบ์ที่ขึ้นชื่อเรื่องความนุ่มและเงียบ
      เหมาะกับผู้เล่นที่ชอบฟีลคุมง่ายและเสถียร
    `,
    tags: ["3x3", "DaYan", "magnetic"],
    isFeatured: false
  },
  {
    id: 31,
    name: "DaYan TengYun 2x2 (Magnetic)",
    slug: "dayan-TengYun-2x2-magnetic",
    price: 390,
    oldPrice: 450,
    image: "img/dayan-tengyun-2x2-magnetic.jpg",
    images: ["img/dayan-zhanchi-2x2.jpg"],
    category: "2x2",
    brand: "DaYan",
    difficulty: "เริ่มต้น–แข่งขัน",
    size: "50 มม.",
    stock: 18,
    shortDescription: "2x2 ลื่น คุมง่าย แม่เหล็กกำลังดี",
    description: `
      2x2 จาก DaYan ที่ให้การหมุนลื่นและควบคุมง่าย
      เหมาะทั้งฝึกพื้นฐานและเริ่มทำเวลา
    `,
    tags: ["2x2", "DaYan", "magnetic"],
    isFeatured: false
  },
  {
    id: 32,
    name: "MF8 DaYan 62mm 4x4x4 Speed Magic Cube Colored",
    slug: "MF8-DaYan-62mm-4x4x4-Speed-Magic-Cube-Colored",
    price: 690,
    oldPrice: 790,
    image: "img/dayan4x4_mf8_v3_62_black_1-removebg-preview.png",
    images: ["img/dayan-4x4.jpg"],
    category: "4x4",
    brand: "DaYan",
    difficulty: "กลาง–แข่งขัน",
    size: "60 มม.",
    stock: 12,
    shortDescription: "4x4 เสถียร หมุนดี เหมาะฝึกทำเวลา",
    description: `
      4x4 จาก DaYan เน้นความนิ่ง ลดการค้างของชิ้น
      เหมาะสำหรับผู้เล่นที่อยากอัปเกรดไปสู่ระดับแข่งขัน
    `,
    tags: ["4x4", "DaYan", "magnetic"],
    isFeatured: false
  },
  {
    id: 33,
    name: "DaYan Megaminx (Magnetic)",
    slug: "dayan-megaminx-magnetic",
    price: 690,
    oldPrice: 790,
    image: "img/dayan-mega.jpg",
    images: ["img/dayan-megaminx.jpg"],
    category: "Megaminx",
    brand: "DaYan",
    difficulty: "กลาง",
    size: "มาตรฐานแข่งขัน",
    stock: 10,
    shortDescription: "Megaminx หมุนลื่น คุมง่าย เหมาะฝึกและแข่ง",
    description: `
      Megaminx แม่เหล็กจาก DaYan ให้การหมุนลื่นและคม
      เหมาะกับผู้เล่นที่อยากเริ่มเล่นเมกามินซ์แบบจริงจัง
    `,
    tags: ["megaminx", "DaYan", "magnetic"],
    isFeatured: false
  },
  {
    id: 34,
    name: "DaYan Pyraminx (Magnetic)",
    slug: "dayan-pyraminx-magnetic",
    price: 299,
    oldPrice: 359,
    image: "img/dayan-pira.jpg",
    images: ["img/dayan-pyraminx.jpg"],
    category: "Pyraminx",
    brand: "DaYan",
    difficulty: "เริ่มต้น–กลาง",
    size: "มาตรฐานแข่งขัน",
    stock: 14,
    shortDescription: "Pyraminx แม่เหล็ก หมุนเนียน เหมาะเริ่มทำเวลา",
    description: `
      Pyraminx จาก DaYan ให้แรงดูดที่ช่วยให้คุมทิศทางง่าย
      เหมาะสำหรับผู้เริ่มต้นและผู้เล่นที่ต้องการความเสถียร
    `,
    tags: ["pyraminx", "DaYan", "magnetic"],
    isFeatured: false
  },


  {
    id: 35,
    name: "D-FantiX Cyclone Boys 3x3 Speed Cube Stickerless Magic Cube 3x3x3 Puzzles Toys (56mm)",
    slug: "D-FantiX-Cyclone-Boys-3x3-Speed-Cube-Stickerless-MagicCube-3x3x3-Puzzles-Toys-56mm",
    price: 320,
    image: "img/cycloneboy3x3.jpg",
    images: ["img/cycloneboys-3x3.jpg"],
    category: "3x3",
    brand: "Cyclone Boys",
    difficulty: "เริ่มต้น",
    size: "56 มม.",
    stock: 40,
    shortDescription: "3x3 ราคาประหยัด หมุนลื่น เหมาะมือใหม่",
    description: `
      คิวบ์เริ่มต้นจาก Cyclone Boys เหมาะสำหรับฝึกพื้นฐาน
      ทนทานและคุ้มค่ามากสำหรับผู้เริ่มต้น
    `,
    tags: ["3x3", "Cyclone Boys", "beginner"],
    isFeatured: false
  },
  {
    id: 36,
    name: "Cyclone Boys 2x2",
    slug: "cyclone-boys-2x2",
    price: 145,
    image: "img/cyclone-boys-2x2x2.jpg",
    images: ["img/cycloneboys-2x2.jpg"],
    category: "2x2",
    brand: "Cyclone Boys",
    difficulty: "เริ่มต้น",
    size: "50 มม.",
    stock: 35,
    shortDescription: "2x2 เริ่มต้น หมุนง่าย เหมาะฝึกมือ",
    description: `
      2x2 ราคาประหยัดจาก Cyclone Boys เหมาะสำหรับเด็กและมือใหม่
      หมุนง่ายและทนต่อการใช้งาน
    `,
    tags: ["2x2", "Cyclone Boys", "beginner"],
    isFeatured: false
  },
  {
    id: 37,
    name: "Cyclone Boys 4x4",
    slug: "cyclone-boys-4x4",
    price: 350,
    image: "img/cycloneboy4x4.jpg",
    images: ["img/cycloneboys-4x4.jpg"],
    category: "4x4",
    brand: "Cyclone Boys",
    difficulty: "เริ่มต้น–กลาง",
    size: "60 มม.",
    stock: 20,
    shortDescription: "4x4 สำหรับเริ่มต้น คุ้มค่า เล่นสนุก",
    description: `
      เหมาะสำหรับผู้ที่อยากเริ่มเล่นคิวบ์ใหญ่ 4x4
      ราคาเป็นมิตรและฝึกพื้นฐานได้ดี
    `,
    tags: ["4x4", "Cyclone Boys", "beginner"],
    isFeatured: false
  },
  {
    id: 38,
    name: "Cyclone Boys Pyraminx",
    slug: "cyclone-boys-pyraminx",
    price: 1499,
    oldPrice: 1599,
    image: "img/Cyclone-Boys-Pyraminx-removebg-preview.png",
    images: ["img/cycloneboys-pyraminx.jpg"],
    category: "Pyraminx",
    brand: "Cyclone Boys",
    difficulty: "เริ่มต้น",
    size: "มาตรฐานแข่งขัน",
    stock: 22,
    shortDescription: "Pyraminx เริ่มต้น เล่นง่าย เหมาะฝึกทักษะ",
    description: `
      Pyraminx สำหรับเริ่มต้น เล่นง่ายและเหมาะฝึกการแก้แบบพื้นฐาน
    `,
    tags: ["pyraminx", "Cyclone Boys", "beginner"],
    isFeatured: false
  },
  {
    id: 39,
    name: "Cyclone Boys Megaminx",
    slug: "cyclone-boys-megaminx",
    price: 399,
    oldPrice: 459,
    image: "img/cycloneboy-mega.jpg",
    images: ["img/cycloneboys-megaminx.jpg"],
    category: "Megaminx",
    brand: "Cyclone Boys",
    difficulty: "กลาง",
    size: "มาตรฐานแข่งขัน",
    stock: 12,
    shortDescription: "Megaminx ราคาคุ้ม เหมาะเริ่มเล่นของแปลก",
    description: `
      Megaminx ราคาประหยัด เหมาะกับผู้ที่อยากเริ่มเล่นเมกามินซ์
      เพื่อฝึกทักษะการวางชิ้นและความจำ
    `,
    tags: ["megaminx", "Cyclone Boys", "beginner"],
    isFeatured: false
  },


  {
    id: 40,
    name: "ShengShou (SengSo) YuFeng 3x3 M Stickerless",
    slug: "ShengShou-(SengSo)-YuFeng-3x3-M-Stickerless",
    price: 99,
    oldPrice: 129,
    image: "img/shengshou-sengso-yufeng-3x3-m-stickerless.jpg",
    images: ["img/shengshou-3x3.jpg"],
    category: "3x3",
    brand: "ShengShou",
    difficulty: "เริ่มต้น",
    size: "56 มม.",
    stock: 30,
    shortDescription: "3x3 เริ่มต้น ทนทาน เหมาะฝึกพื้นฐาน",
    description: `
      ShengShou เป็นแบรนด์ที่ขึ้นชื่อเรื่องความทนและคุ้มค่า
      เหมาะสำหรับฝึกแก้รูบิคพื้นฐาน
    `,
    tags: ["3x3", "ShengShou", "beginner"],
    isFeatured: false
  },
  {
    id: 41,
    name: "Shengshou Mr.M 5x5 Magnetic Speed Cube ",
    slug: "Shengshou-Mr.M-5x5-Magnetic-Speed-Cube",
    price: 399,
    oldPrice: 459,
    image: "img/ShengShou5x5.jpg",
    images: ["img/shengshou-5x5.jpg"],
    category: "5x5",
    brand: "ShengShou",
    difficulty: "กลาง",
    size: "62 มม.",
    stock: 18,
    shortDescription: "5x5 ราคาคุ้ม เหมาะเริ่มเล่น Big Cube",
    description: `
      5x5 จาก ShengShou เหมาะกับผู้เริ่มต้นคิวบ์ใหญ่
      หมุนได้ดีและคุ้มค่าในการฝึก
    `,
    tags: ["5x5", "ShengShou", "beginner"],
    isFeatured: false
  },
  {
    id: 42,
    name: "ShengShou 6x6",
    slug: "shengshou-6x6",
    price: 499,
    oldPrice: 590,
    image: "img/shengshou-6x6-black.jpg",
    images: ["img/shengshou-6x6.jpg"],
    category: "6x6",
    brand: "ShengShou",
    difficulty: "ยาก",
    size: "65 มม.",
    stock: 12,
    shortDescription: "6x6 สำหรับฝึกความอดทนและทักษะคิวบ์ใหญ่",
    description: `
      เหมาะสำหรับผู้ที่อยากขยับจาก 5x5 ไปสู่คิวบ์ใหญ่ขึ้น
      เป็นรุ่นที่คุ้มค่าและนิยมในกลุ่มผู้เริ่มเล่น 6x6
    `,
    tags: ["6x6", "ShengShou"],
    isFeatured: false
  },
  {
    id: 43,
    name: "ShengShou 7x7",
    slug: "shengshou-7x7",
    price: 690,
    oldPrice: 790,
    image: "img/shengshou-7x7-black.jpg",
    images: ["img/shengshou-7x7.jpg"],
    category: "7x7",
    brand: "ShengShou",
    difficulty: "ยากมาก",
    size: "69 มม.",
    stock: 10,
    shortDescription: "7x7 ราคาคุ้ม เหมาะฝึกคิวบ์ใหญ่ระดับสูง",
    description: `
      7x7 ของ ShengShou เหมาะสำหรับผู้ที่อยากฝึกคิวบ์ใหญ่แบบจริงจัง
      ให้ประสบการณ์เล่นสนุกและท้าทาย
    `,
    tags: ["7x7", "ShengShou"],
    isFeatured: false
  },
  {
    id: 44,
    name: "D-FantiX Shengshou Mirror Cube 3x3x3",
    slug: "shengshou-mirror-3x3",
    price: 399,
    oldPrice: 489,
    image: "img/shengshou-mirror.jpg",
    images: ["img/shengshou-mirror-3x3.jpg"],
    category: "Mirror",
    brand: "ShengShou",
    difficulty: "กลาง",
    size: "มาตรฐาน",
    stock: 20,
    shortDescription: "Mirror Cube แก้ด้วยรูปทรง สนุกและฝึกสมอง",
    description: `
      Mirror Cube เป็นคิวบ์ที่ไม่ใช้สีในการแก้ แต่ใช้รูปทรงของชิ้นส่วน
      เหมาะสำหรับผู้ที่อยากลองอะไรแปลกใหม่
    `,
    tags: ["mirror", "ShengShou"],
    isFeatured: true
  },


  {
    id: 45,
    name: "YuXin Little Magic 3x3",
    slug: "yuxin-little-magic-3x3",
    price: 199,
    image: "img/yuxin3x3.jpg",
    images: ["img/yuxin-little-magic-3x3.jpg"],
    category: "3x3",
    brand: "YuXin",
    difficulty: "เริ่มต้น–กลาง",
    size: "56 มม.",
    stock: 35,
    shortDescription: "3x3 ยอดนิยมสายคุ้ม ลื่นมาก เหมาะเริ่มสปีด",
    description: `
      YuXin Little Magic เป็นรุ่นที่ขึ้นชื่อเรื่องความลื่นและราคาคุ้มค่า
      เหมาะทั้งมือใหม่และผู้ที่เริ่มฝึกสปีดคิวบ์
    `,
    tags: ["3x3", "YuXin", "beginner"],
    isFeatured: true
  },
  {
    id: 46,
    name: "YuXin 2x2 (Magnetic)",
    slug: "yuxin-2x2-magnetic",
    price: 199,
    image: "img/yuxin2x2.jpg",
    images: ["img/yuxin-2x2-magnetic.jpg"],
    category: "2x2",
    brand: "YuXin",
    difficulty: "เริ่มต้น–แข่งขัน",
    size: "50 มม.",
    stock: 20,
    shortDescription: "2x2 แม่เหล็ก หมุนไว คุมง่าย",
    description: `
      2x2 แม่เหล็กจาก YuXin เหมาะกับคนที่อยากอัปเกรดจากรุ่นเริ่มต้น
      ช่วยให้การหมุนเข้าที่ง่ายขึ้น
    `,
    tags: ["2x2", "YuXin", "magnetic"],
    isFeatured: false
  },
  {
    id: 47,
    name: "YuXin 4x4 (Magnetic)",
    slug: "yuxin-4x4-magnetic",
    price: 590,
    oldPrice: 690,
    image: "img/yuxin4x4.jpg",
    images: ["img/yuxin-4x4-magnetic.jpg"],
    category: "4x4",
    brand: "YuXin",
    difficulty: "กลาง–แข่งขัน",
    size: "60 มม.",
    stock: 14,
    shortDescription: "4x4 แม่เหล็ก เสถียร เหมาะฝึกทำเวลา",
    description: `
      4x4 แม่เหล็กจาก YuXin ให้การควบคุมที่ดี ลดการค้าง
      เหมาะกับผู้ที่เริ่มฝึกทำเวลา 4x4
    `,
    tags: ["4x4", "YuXin", "magnetic"],
    isFeatured: false
  },
  {
    id: 48,
    name: "YuXin Little Magic Pyraminx",
    slug: "YuXin-Little-Magic-Pyraminx",
    price: 259,
    oldPrice: 299,
    image: "img/yuxinpyra.jpg",
    images: ["img/yuxin-pyraminx-magnetic.jpg"],
    category: "Pyraminx",
    brand: "YuXin",
    difficulty: "เริ่มต้น",
    size: "มาตรฐานแข่งขัน",
    stock: 16,
    shortDescription: "Pyraminx แม่เหล็ก หมุนเนียน ตอบสนองไว",
    description: `
      Pyraminx จาก YuXin ให้ความลื่นและแรงดูดที่ช่วยให้คุมทิศทางง่าย
      เหมาะสำหรับมือใหม่และฝึกความเร็ว
    `,
    tags: ["pyraminx", "YuXin", "magnetic"],
    isFeatured: false
  },
  {
    id: 49,
    name: "YuXin Little Magic Megaminx V3 (Magnetic)",
    slug: "yuxin-megaminx-magnetic",
    price: 490,
    image: "img/yuxinmega.jpg",
    images: ["img/yuxin-megaminx-magnetic.jpg"],
    category: "Megaminx",
    brand: "YuXin",
    difficulty: "กลาง",
    size: "มาตรฐานแข่งขัน",
    stock: 10,
    shortDescription: "Megaminx แม่เหล็ก หมุนดี เหมาะเล่นจริงจัง",
    description: `
      Megaminx แม่เหล็กจาก YuXin เหมาะกับผู้ที่อยากเล่นเมกามินซ์แบบจริงจัง
      ช่วยให้การหมุนเข้าที่แม่นยำขึ้น
    `,
    tags: ["megaminx", "YuXin", "magnetic"],
    isFeatured: false
  },


  {
    id: 50,
    name: "MFJS Meilong 3x3",
    slug: "mfjs-meilong-3x3",
    price: 259,
    image: "img/MFJS3x3.jpg",
    images: ["img/mfjs-meilong-3x3.jpg"],
    category: "3x3",
    brand: "MFJS",
    difficulty: "เริ่มต้น",
    size: "56 มม.",
    stock: 45,
    shortDescription: "3x3 ราคาประหยัด หมุนลื่น เหมาะมือใหม่",
    description: `
      MFJS เป็นแบรนด์ที่เน้นความคุ้มค่า เหมาะสำหรับผู้เริ่มต้น
      รุ่นนี้เหมาะฝึกพื้นฐานและใช้ในห้องเรียน/ชมรม
    `,
    tags: ["3x3", "MFJS", "beginner"],
    isFeatured: false
  },
  {
    id: 51,
    name: "MFJS 2x2 (Magnetic)",
    slug: "mfjs-2x2-magnetic",
    price: 149,
    oldPrice: 189,
    image: "img/MFJS2x2.jpg",
    images: ["img/mfjs-2x2-magnetic.jpg"],
    category: "2x2",
    brand: "MFJS",
    difficulty: "เริ่มต้น",
    size: "50 มม.",
    stock: 30,
    shortDescription: "2x2 แม่เหล็ก ราคาคุ้ม คุมง่าย",
    description: `
      2x2 แม่เหล็กจาก MFJS เหมาะสำหรับมือใหม่ที่อยากได้คิวบ์คุมง่ายขึ้น
      ช่วยให้การหมุนเข้าที่ชัดเจน
    `,
    tags: ["2x2", "MFJS", "magnetic", "beginner"],
    isFeatured: false
  },
  {
    id: 52,
    name: "MFJS 4x4",
    slug: "mfjs-4x4",
    price: 259,
    oldPrice: 299,
    image: "img/MFJS4x4.jpg",
    images: ["img/mfjs-4x4.jpg"],
    category: "4x4",
    brand: "MFJS",
    difficulty: "เริ่มต้น–กลาง",
    size: "60 มม.",
    stock: 20,
    shortDescription: "4x4 เริ่มต้น คุ้มค่า เหมาะฝึกขั้นต่อไป",
    description: `
      เหมาะสำหรับผู้เริ่มเล่นคิวบ์ใหญ่ 4x4 แบบประหยัด
      ฝึกพื้นฐานก่อนอัปเกรดไปสู่รุ่นแข่งขัน
    `,
    tags: ["4x4", "MFJS", "beginner"],
    isFeatured: false
  },
  {
    id: 53,
    name: "MFJS Pyraminx (Magnetic)",
    slug: "mfjs-pyraminx-magnetic",
    price: 199,
    oldPrice: 239,
    image: "img/MFJSpyra.jpg",
    images: ["img/mfjs-pyraminx-magnetic.jpg"],
    category: "Pyraminx",
    brand: "MFJS",
    difficulty: "เริ่มต้น",
    size: "มาตรฐานแข่งขัน",
    stock: 18,
    shortDescription: "Pyraminx แม่เหล็ก คุ้มค่า เหมาะฝึกทำเวลา",
    description: `
      Pyraminx แม่เหล็กจาก MFJS ให้ความลื่นและควบคุมง่าย
      เหมาะสำหรับผู้เริ่มต้นและฝึกความเร็ว
    `,
    tags: ["pyraminx", "MFJS", "magnetic", "beginner"],
    isFeatured: false
  },
  {
    id: 54,
    name: "MFJS Megaminx",
    slug: "mfjs-megaminx",
    price: 259,
    oldPrice: 399,
    image: "img/MFJSmega.jpg",
    images: ["img/mfjs-megaminx.jpg"],
    category: "Megaminx",
    brand: "MFJS",
    difficulty: "กลาง",
    size: "มาตรฐานแข่งขัน",
    stock: 12,
    shortDescription: "Megaminx ราคาคุ้ม เหมาะเริ่มเล่นของแปลก",
    description: `
      Megaminx จาก MFJS เหมาะสำหรับผู้ที่อยากลองเมกามินซ์ในงบประหยัด
      ใช้ฝึกทักษะและความจำได้ดี
    `,
    tags: ["megaminx", "MFJS"],
    isFeatured: false
  }
];

window.products = products;
