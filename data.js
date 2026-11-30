// Curriculum & Content for Kindergarten 3 (อนุบาล 3, ages 5–6)

window.GAME_DATA = {
  subjects: {
    math: {
      title: "คณิตศาสตร์หรรษา",
      icon: "🔢",
      modes: [
        {
          id: "math-count",
          emoji: "🍎",
          title: "นับจำนวน (1–15)",
          sub: "ช่วยกันนับรูปภาพว่ามีกี่อัน"
        },
        {
          id: "math-add",
          emoji: "➕",
          title: "บวกเลขสนุก",
          sub: "รวมจำนวนไม่เกิน 10"
        },
        {
          id: "math-sub",
          emoji: "➖",
          title: "ลบเลขง่ายๆ",
          sub: "หักออกแล้วเหลือกี่อัน"
        },
        {
          id: "math-compare",
          emoji: "⚖️",
          title: "มากกว่า / น้อยกว่า",
          sub: "เปรียบเทียบตัวเลข 1–10"
        }
      ]
    },
    thai: {
      title: "ภาษาไทยแสนสนุก",
      icon: "🇹🇭",
      modes: [
        {
          id: "thai-consonants",
          emoji: "🐔",
          title: "ทายพยัญชนะ ก–ฮ (ครบ 44 ตัว)",
          sub: "ดูภาพและฟังเสียงแล้วเลือกพยัญชนะ"
        },
        {
          id: "thai-vowels",
          emoji: "🎵",
          title: "รู้จักสระพื้นฐาน",
          sub: "สระ อา อี อู โอ ไ- ใ- แ- เ-"
        },
        {
          id: "thai-cat-animals",
          emoji: "🐱",
          title: "อ่านคำไทย: หมวดสัตว์",
          sub: "สัตว์น่ารัก 25 คำ"
        },
        {
          id: "thai-cat-food",
          emoji: "🍓",
          title: "อ่านคำไทย: ผัก ผลไม้ อาหาร",
          sub: "ของกินแสนอร่อย 22 คำ"
        },
        {
          id: "thai-cat-bodyFamily",
          emoji: "👨‍👩‍👧",
          title: "อ่านคำไทย: ร่างกาย & ครอบครัว",
          sub: "อวัยวะและบุคคลใกล้ตัว 18 คำ"
        },
        {
          id: "thai-cat-things",
          emoji: "🎒",
          title: "อ่านคำไทย: ของใช้ & โรงเรียน",
          sub: "สิ่งของรอบตัว 20 คำ"
        },
        {
          id: "thai-cat-natureVehicles",
          emoji: "🌈",
          title: "อ่านคำไทย: ธรรมชาติ & รถ",
          sub: "ท้องฟ้า ต้นไม้ ยานพาหนะ 20 คำ"
        }
      ]
    },
    english: {
      title: "ภาษาอังกฤษสนุกจัง",
      icon: "🇬🇧",
      modes: [
        {
          id: "en-alphabet",
          emoji: "🔤",
          title: "A–Z Phonics (ครบ 26 ตัว)",
          sub: "ทายตัวอักษรภาษาอังกฤษจากภาพ"
        },
        {
          id: "en-cat-animals",
          emoji: "🦁",
          title: "Animals (สัตว์น่ารัก)",
          sub: "คำศัพท์สัตว์ 25 คำ"
        },
        {
          id: "en-cat-food",
          emoji: "🍓",
          title: "Fruits & Food (ผลไม้และอาหาร)",
          sub: "คำศัพท์ของกิน 23 คำ"
        },
        {
          id: "en-colors",
          emoji: "🎨",
          title: "Colors (สีสันสดใส)",
          sub: "รู้จักชื่อสีภาษาอังกฤษ"
        },
        {
          id: "en-cat-body",
          emoji: "👀",
          title: "Body Parts (ร่างกาย)",
          sub: "อวัยวะต่างๆ 12 คำ"
        },
        {
          id: "en-cat-family",
          emoji: "👨‍👩‍👧",
          title: "Family & Jobs (ครอบครัว & อาชีพ)",
          sub: "บุคคลรอบตัว 12 คำ"
        },
        {
          id: "en-cat-schoolThings",
          emoji: "🏫",
          title: "School & Things (โรงเรียน & สิ่งของ)",
          sub: "ของใช้รอบตัว 18 คำ"
        },
        {
          id: "en-cat-natureVehicles",
          emoji: "🚀",
          title: "Nature & Vehicles (ธรรมชาติ & รถ)",
          sub: "ธรรมชาติและยานพาหนะ 18 คำ"
        },
        {
          id: "en-cat-numbers",
          emoji: "🔟",
          title: "Numbers 1–10 (ตัวเลข)",
          sub: "ฝึกอ่านตัวเลข One ถึง Ten"
        }
      ]
    },
    name: {
      title: "ฝึกชื่อและหัดเขียนของน้องโนเบลล์",
      icon: "🎀",
      modes: [
        {
          id: "name-spell-nick",
          emoji: "🧩",
          title: "สะกดชื่อเล่น: โนเบลล์",
          sub: "เรียงตัวอักษรคำว่า โนเบลล์"
        },
        {
          id: "name-spell-full",
          emoji: "👑",
          title: "สะกดชื่อจริง–นามสกุล",
          sub: "เด็กหญิง สุภัควี พวงนิล"
        },
        {
          id: "name-spell-school",
          emoji: "🏫",
          title: "สะกดชื่อโรงเรียน & คุณครู",
          sub: "โรงเรียน วัดหนองสะเดา • คุณครู • อนุบาล"
        },
        {
          id: "name-spell-family",
          emoji: "👨‍👩‍👧",
          title: "สะกดคำ: ครอบครัว & คำสุภาพ",
          sub: "คุณพ่อ คุณแม่ คุณปู่ คุณย่า สวัสดี ขอบคุณ"
        },
        {
          id: "name-spell-classroom",
          emoji: "✏️",
          title: "สะกดคำ: อุปกรณ์การเรียน",
          sub: "ดินสอ ยางลบ สมุด หนังสือ กระเป๋า เพื่อน"
        },
        {
          id: "name-spell-animals",
          emoji: "🐱",
          title: "สะกดคำ: สัตว์น่ารัก",
          sub: "แมว หมา ปลา ช้าง กระต่าย ผีเสื้อ"
        },
        {
          id: "name-spell-foodNature",
          emoji: "🌈",
          title: "สะกดคำ: ผลไม้ ธรรมชาติ รถ",
          sub: "กล้วย แตงโม ดอกไม้ สายรุ้ง รถยนต์ เครื่องบิน"
        },
        {
          id: "name-trace",
          emoji: "✍️",
          title: "หัดเขียน (ลากเส้นตามรอย 6 หมวด)",
          sub: "ชื่อหนู • โรงเรียน • ครอบครัว • สัตว์ • ธรรมชาติ • เลข"
        }
      ]
    }
  },

  nameSpelling: {
    nickname: [
      {
        label: "ชื่อเล่นของหนู",
        fullText: "โนเบลล์",
        reading: "โน-เบลล์",
        speak: "ชื่อเล่น โนเบลล์",
        parts: ["โ", "น", "เ", "บ", "ล", "ล์"]
      }
    ],
    fullname: [
      {
        label: "คำนำหน้าชื่อ (1/3)",
        fullText: "เด็กหญิง",
        reading: "เด็ก-หญิง",
        speak: "เด็กหญิง",
        parts: ["เ", "ด็", "ก", "ห", "ญิ", "ง"]
      },
      {
        label: "ชื่อจริง (2/3)",
        fullText: "สุภัควี",
        reading: "สุ-ภัค-คะ-วี",
        speak: "สุ ภัค คะ วี",
        parts: ["สุ", "ภั", "ค", "วี"]
      },
      {
        label: "นามสกุล (3/3)",
        fullText: "พวงนิล",
        reading: "พวง-นิล",
        speak: "พวง นิล",
        parts: ["พ", "ว", "ง", "นิ", "ล"]
      }
    ],
    school: [
      {
        label: "โรงเรียนของหนู (1/5)",
        fullText: "โรงเรียน",
        reading: "โรง-เรียน",
        speak: "โรงเรียน",
        parts: ["โ", "ร", "ง", "เ", "รี", "ย", "น"]
      },
      {
        label: "ชื่อโรงเรียน (2/5)",
        fullText: "วัดหนอง",
        reading: "วัด-หนอง",
        speak: "วัด หนอง",
        parts: ["วั", "ด", "ห", "น", "อ", "ง"]
      },
      {
        label: "ชื่อโรงเรียน (3/5)",
        fullText: "สะเดา",
        reading: "สะ-เดา",
        speak: "สะ เดา",
        parts: ["ส", "ะ", "เ", "ด", "า"]
      },
      {
        label: "ผู้สอนของหนู (4/5)",
        fullText: "คุณครู",
        reading: "คุณ-ครู",
        speak: "คุณครู",
        parts: ["คุ", "ณ", "ค", "รู"]
      },
      {
        label: "ระดับชั้นของหนู (5/5)",
        fullText: "อนุบาล",
        reading: "อะ-นุ-บาล",
        speak: "อนุบาล",
        parts: ["อ", "นุ", "บ", "า", "ล"]
      }
    ],
    k3words: [
      {
        label: "ครอบครัวแสนรัก",
        fullText: "คุณพ่อ",
        reading: "คุณ-พ่อ",
        speak: "คุณพ่อ",
        parts: ["คุ", "ณ", "พ่", "อ"]
      },
      {
        label: "ครอบครัวแสนรัก",
        fullText: "คุณแม่",
        reading: "คุณ-แม่",
        speak: "คุณแม่",
        parts: ["คุ", "ณ", "แ", "ม่"]
      },
      {
        label: "ที่โรงเรียน",
        fullText: "เพื่อน",
        reading: "เพื่อน",
        speak: "เพื่อน",
        parts: ["เ", "พื่", "อ", "น"]
      },
      {
        label: "บ้านแสนสุข",
        fullText: "บ้าน",
        reading: "บ้าน",
        speak: "บ้าน",
        parts: ["บ้", "า", "น"]
      },
      {
        label: "อุปกรณ์การเรียน",
        fullText: "ดินสอ",
        reading: "ดิน-สอ",
        speak: "ดินสอ",
        parts: ["ดิ", "น", "ส", "อ"]
      },
      {
        label: "อุปกรณ์การเรียน",
        fullText: "หนังสือ",
        reading: "หนัง-สือ",
        speak: "หนังสือ",
        parts: ["ห", "นั", "ง", "สื", "อ"]
      },
      {
        label: "คำทักทายไพเราะ",
        fullText: "สวัสดี",
        reading: "สะ-หวัด-ดี",
        speak: "สวัสดี",
        parts: ["ส", "วั", "ส", "ดี"]
      },
      {
        label: "คำพูดน่ารัก",
        fullText: "ขอบคุณ",
        reading: "ขอบ-คุณ",
        speak: "ขอบคุณ",
        parts: ["ข", "อ", "บ", "คุ", "ณ"]
      }
    ]
  },

  nameTracingItems: [
    {
      id: "nick",
      label: "โนเบลล์",
      lines: ["โนเบลล์"],
      reading: "ชื่อเล่น: โน-เบลล์",
      speak: "โนเบลล์"
    },
    {
      id: "prefix",
      label: "เด็กหญิง",
      lines: ["เด็กหญิง"],
      reading: "คำนำหน้า: เด็ก-หญิง",
      speak: "เด็กหญิง"
    },
    {
      id: "first",
      label: "สุภัควี",
      lines: ["สุภัควี"],
      reading: "ชื่อจริง: สุ-ภัค-คะ-วี",
      speak: "สุ ภัค คะ วี"
    },
    {
      id: "last",
      label: "พวงนิล",
      lines: ["พวงนิล"],
      reading: "นามสกุล: พวง-นิล",
      speak: "พวง นิล"
    },
    {
      id: "full",
      label: "ชื่อเต็ม",
      lines: ["เด็กหญิง สุภัควี", "พวงนิล"],
      reading: "เด็กหญิง สุ-ภัค-คะ-วี พวง-นิล",
      speak: "เด็กหญิง สุ ภัค คะ วี พวง นิล"
    },
    {
      id: "school-word",
      label: "โรงเรียน",
      lines: ["โรงเรียน"],
      reading: "โรง-เรียน",
      speak: "โรงเรียน"
    },
    {
      id: "school-name",
      label: "วัดหนองสะเดา",
      lines: ["โรงเรียน", "วัดหนองสะเดา"],
      reading: "โรง-เรียน วัด-หนอง-สะ-เดา",
      speak: "โรงเรียน วัดหนองสะเดา"
    },
    {
      id: "teacher",
      label: "คุณครู",
      lines: ["คุณครู"],
      reading: "คุณ-ครู",
      speak: "คุณครู"
    },
    {
      id: "k3",
      label: "อนุบาล 3",
      lines: ["อนุบาล 3"],
      reading: "อะ-นุ-บาล สาม",
      speak: "อนุบาล 3"
    },
    {
      id: "dad",
      label: "คุณพ่อ",
      lines: ["คุณพ่อ"],
      reading: "คุณ-พ่อ",
      speak: "คุณพ่อ"
    },
    {
      id: "mom",
      label: "คุณแม่",
      lines: ["คุณแม่"],
      reading: "คุณ-แม่",
      speak: "คุณแม่"
    },
    {
      id: "sawasdee",
      label: "สวัสดี",
      lines: ["สวัสดี"],
      reading: "สะ-หวัด-ดี",
      speak: "สวัสดี"
    },
    {
      id: "thankyou",
      label: "ขอบคุณ",
      lines: ["ขอบคุณ"],
      reading: "ขอบ-คุณ",
      speak: "ขอบคุณ"
    },
    {
      id: "pencil",
      label: "ดินสอ",
      lines: ["ดินสอ"],
      reading: "ดิน-สอ",
      speak: "ดินสอ"
    },
    {
      id: "book",
      label: "หนังสือ",
      lines: ["หนังสือ"],
      reading: "หนัง-สือ",
      speak: "หนังสือ"
    }
  ],

  countEmojis: [
    { emoji: "🍎", name: "แอปเปิล" },
    { emoji: "⭐", name: "ดาว" },
    { emoji: "🐥", name: "ลูกเจี๊ยบ" },
    { emoji: "🚗", name: "รถยนต์" },
    { emoji: "🍓", name: "สตรอว์เบอร์รี" },
    { emoji: "🦕", name: "ไดโนเสาร์" },
    { emoji: "🎈", name: "ลูกโป่ง" },
    { emoji: "🧁", name: "คัพเค้ก" },
    { emoji: "🦋", name: "ผีเสื้อ" },
    { emoji: "⚽", name: "ลูกบอล" }
  ],

  thaiConsonants: [
    { letter: "ก", word: "ไก่", emoji: "🐔", speak: "กอ ไก่" },
    { letter: "ข", word: "ไข่", emoji: "🥚", speak: "ขอ ไข่" },
    { letter: "ค", word: "ควาย", emoji: "🐃", speak: "คอ ควาย" },
    { letter: "ง", word: "งู", emoji: "🐍", speak: "งอ งู" },
    { letter: "จ", word: "จาน", emoji: "🍽️", speak: "จอ จาน" },
    { letter: "ช", word: "ช้าง", emoji: "🐘", speak: "ชอ ช้าง" },
    { letter: "ด", word: "เด็ก", emoji: "👧", speak: "ดอ เด็ก" },
    { letter: "ต", word: "เต่า", emoji: "🐢", speak: "ตอ เต่า" },
    { letter: "ถ", word: "ถุง", emoji: "🛍️", speak: "ถอ ถุง" },
    { letter: "ท", word: "ทหาร", emoji: "🪖", speak: "ทอ ทหาร" },
    { letter: "น", word: "หนู", emoji: "🐭", speak: "นอ หนู" },
    { letter: "บ", word: "ใบไม้", emoji: "🍃", speak: "บอ ใบไม้" },
    { letter: "ป", word: "ปลา", emoji: "🐟", speak: "ปอ ปลา" },
    { letter: "ผ", word: "ผึ้ง", emoji: "🐝", speak: "ผอ ผึ้ง" },
    { letter: "พ", word: "พาน", emoji: "🏆", speak: "พอ พาน" },
    { letter: "ฟ", word: "ฟัน", emoji: "🦷", speak: "ฟอ ฟัน" },
    { letter: "ม", word: "ม้า", emoji: "🐴", speak: "มอ ม้า" },
    { letter: "ย", word: "ยักษ์", emoji: "👹", speak: "ยอ ยักษ์" },
    { letter: "ร", word: "เรือ", emoji: "⛵", speak: "รอ เรือ" },
    { letter: "ล", word: "ลิง", emoji: "🐒", speak: "ลอ ลิง" },
    { letter: "ว", word: "แหวน", emoji: "💍", speak: "วอ แหวน" },
    { letter: "ส", word: "เสือ", emoji: "🐯", speak: "สอ เสือ" },
    { letter: "ห", word: "หีบ", emoji: "🧰", speak: "หอ หีบ" },
    { letter: "อ", word: "อ่าง", emoji: "🛁", speak: "ออ อ่าง" },
    { letter: "ฮ", word: "นกฮูก", emoji: "🦉", speak: "ฮอ นกฮูก" }
  ],

  thaiWords: [
    { word: "กา", emoji: "🐦‍⬛", speak: "กา" },
    { word: "ตา", emoji: "👀", speak: "ตา" },
    { word: "หู", emoji: "👂", speak: "หู" },
    { word: "มือ", emoji: "✋", speak: "มือ" },
    { word: "ขา", emoji: "🦵", speak: "ขา" },
    { word: "แมว", emoji: "🐱", speak: "แมว" },
    { word: "หมา", emoji: "🐶", speak: "หมา" },
    { word: "ปลา", emoji: "🐟", speak: "ปลา" },
    { word: "ปู", emoji: "🦀", speak: "ปู" },
    { word: "หมู", emoji: "🐷", speak: "หมู" },
    { word: "ดาว", emoji: "⭐", speak: "ดาว" },
    { word: "บ้าน", emoji: "🏠", speak: "บ้าน" },
    { word: "ฟ้า", emoji: "☁️", speak: "ฟ้า" },
    { word: "นา", emoji: "🌾", speak: "นา" },
    { word: "ยา", emoji: "💊", speak: "ยา" },
    { word: "โบ", emoji: "🎀", speak: "โบ" },
    { word: "วัว", emoji: "🐄", speak: "วัว" },
    { word: "นก", emoji: "🐦", speak: "นก" }
  ],

  thaiVowels: [
    { vowel: "–า", name: "สระ อา", example: "กา", emoji: "🐦‍⬛", speak: "คำว่า กา ประสมด้วยสระอะไร" },
    { vowel: "–ี", name: "สระ อี", example: "หมี", emoji: "🐻", speak: "คำว่า หมี ประสมด้วยสระอะไร" },
    { vowel: "–ู", name: "สระ อู", example: "ปู", emoji: "🦀", speak: "คำว่า ปู ประสมด้วยสระอะไร" },
    { vowel: "โ–", name: "สระ โอ", example: "โบ", emoji: "🎀", speak: "คำว่า โบ ประสมด้วยสระอะไร" },
    { vowel: "ไ–", name: "สระ ไอ ไม้มลาย", example: "ไฟ", emoji: "🔥", speak: "คำว่า ไฟ ประสมด้วยสระอะไร" },
    { vowel: "ใ–", name: "สระ ใอ ไม้ม้วน", example: "ใจ", emoji: "❤️", speak: "คำว่า ใจ ประสมด้วยสระอะไร" },
    { vowel: "แ–", name: "สระ แอ", example: "แพ", emoji: "🛶", speak: "คำว่า แพ ประสมด้วยสระอะไร" },
    { vowel: "เ–", name: "สระ เอ", example: "ทะเล", emoji: "🏖️", speak: "คำว่า ทะเล ประสมด้วยสระอะไร" }
  ],

  englishAlphabet: [
    { letter: "Aa", word: "Apple", thai: "แอปเปิล", emoji: "🍎" },
    { letter: "Bb", word: "Ball", thai: "ลูกบอล", emoji: "⚽" },
    { letter: "Cc", word: "Cat", thai: "แมว", emoji: "🐱" },
    { letter: "Dd", word: "Dog", thai: "สุนัข", emoji: "🐶" },
    { letter: "Ee", word: "Elephant", thai: "ช้าง", emoji: "🐘" },
    { letter: "Ff", word: "Fish", thai: "ปลา", emoji: "🐟" },
    { letter: "Gg", word: "Grapes", thai: "องุ่น", emoji: "🍇" },
    { letter: "Hh", word: "Hat", thai: "หมวก", emoji: "🎩" },
    { letter: "Ii", word: "Ice cream", thai: "ไอศกรีม", emoji: "🍦" },
    { letter: "Jj", word: "Juice", thai: "น้ำผลไม้", emoji: "🧃" },
    { letter: "Kk", word: "Kite", thai: "ว่าว", emoji: "🪁" },
    { letter: "Ll", word: "Lion", thai: "สิงโต", emoji: "🦁" },
    { letter: "Mm", word: "Monkey", thai: "ลิง", emoji: "🐒" },
    { letter: "Nn", word: "Nose", thai: "จมูก", emoji: "👃" },
    { letter: "Oo", word: "Orange", thai: "ส้ม", emoji: "🍊" },
    { letter: "Pp", word: "Pig", thai: "หมู", emoji: "🐷" },
    { letter: "Qq", word: "Queen", thai: "ราชินี", emoji: "👑" },
    { letter: "Rr", word: "Rabbit", thai: "กระต่าย", emoji: "🐰" },
    { letter: "Ss", word: "Sun", thai: "พระอาทิตย์", emoji: "☀️" },
    { letter: "Tt", word: "Tiger", thai: "เสือ", emoji: "🐯" },
    { letter: "Uu", word: "Umbrella", thai: "ร่ม", emoji: "☂️" },
    { letter: "Vv", word: "Violin", thai: "ไวโอลิน", emoji: "🎻" },
    { letter: "Ww", word: "Whale", thai: "วาฬ", emoji: "🐳" },
    { letter: "Xx", word: "Xylophone", thai: "ระนาด", emoji: "🎼" },
    { letter: "Yy", word: "Yo-yo", thai: "โยโย่", emoji: "🪀" },
    { letter: "Zz", word: "Zebra", thai: "ม้าลาย", emoji: "🦓" }
  ],

  englishAnimals: [
    { word: "Cat", thai: "แมว", emoji: "🐱" },
    { word: "Dog", thai: "สุนัข", emoji: "🐶" },
    { word: "Lion", thai: "สิงโต", emoji: "🦁" },
    { word: "Elephant", thai: "ช้าง", emoji: "🐘" },
    { word: "Monkey", thai: "ลิง", emoji: "🐒" },
    { word: "Rabbit", thai: "กระต่าย", emoji: "🐰" },
    { word: "Duck", thai: "เป็ด", emoji: "🦆" },
    { word: "Frog", thai: "กบ", emoji: "🐸" },
    { word: "Panda", thai: "แพนด้า", emoji: "🐼" },
    { word: "Tiger", thai: "เสือ", emoji: "🐯" },
    { word: "Pig", thai: "หมู", emoji: "🐷" },
    { word: "Cow", thai: "วัว", emoji: "🐄" }
  ],

  englishColors: [
    { word: "Red", thai: "สีแดง", hex: "#ef4444" },
    { word: "Blue", thai: "สีน้ำเงิน", hex: "#3b82f6" },
    { word: "Yellow", thai: "สีเหลือง", hex: "#facc15" },
    { word: "Green", thai: "สีเขียว", hex: "#22c55e" },
    { word: "Orange", thai: "สีส้ม", hex: "#f97316" },
    { word: "Purple", thai: "สีม่วง", hex: "#a855f7" },
    { word: "Pink", thai: "สีชมพู", hex: "#ec4899" },
    { word: "Brown", thai: "สีน้ำตาล", hex: "#92400e" }
  ],

  englishFruits: [
    { word: "Apple", thai: "แอปเปิล", emoji: "🍎" },
    { word: "Banana", thai: "กล้วย", emoji: "🍌" },
    { word: "Orange", thai: "ส้ม", emoji: "🍊" },
    { word: "Grapes", thai: "องุ่น", emoji: "🍇" },
    { word: "Strawberry", thai: "สตรอว์เบอร์รี", emoji: "🍓" },
    { word: "Watermelon", thai: "แตงโม", emoji: "🍉" },
    { word: "Mango", thai: "มะม่วง", emoji: "🥭" },
    { word: "Pineapple", thai: "สับปะรด", emoji: "🍍" },
    { word: "Cherry", thai: "เชอร์รี", emoji: "🍒" },
    { word: "Peach", thai: "ลูกพีช", emoji: "🍑" }
  ],

  stickers: [
    { id: "unicorn", emoji: "🦄", name: "ยูนิคอร์น" },
    { id: "dino", emoji: "🦕", name: "ไดโนเสาร์" },
    { id: "rocket", emoji: "🚀", name: "จรวดอวกาศ" },
    { id: "panda", emoji: "🐼", name: "น้องแพนด้า" },
    { id: "rainbow", emoji: "🌈", name: "สายรุ้ง" },
    { id: "crown", emoji: "👑", name: "มงกุฎเจ้าหญิง" },
    { id: "lion", emoji: "🦁", name: "สิงโตเจ้าป่า" },
    { id: "whale", emoji: "🐳", name: "วาฬน้อย" },
    { id: "butterfly", emoji: "🦋", name: "ผีเสื้อแสนสวย" },
    { id: "icecream", emoji: "🍦", name: "ไอศกรีม" },
    { id: "robot", emoji: "🤖", name: "หุ่นยนต์" },
    { id: "koala", emoji: "🐨", name: "โคอาลา" },
    { id: "penguin", emoji: "🐧", name: "เพนกวิน" },
    { id: "star", emoji: "🌟", name: "ดาววิเศษ" },
    { id: "cupcake", emoji: "🧁", name: "คัพเค้ก" },
    { id: "bee", emoji: "🐝", name: "ผึ้งน้อย" },
    { id: "fox", emoji: "🦊", name: "จิ้งจอกน้อย" },
    { id: "sun", emoji: "🌞", name: "พระอาทิตย์ยิ้ม" }
  ],

  praiseThai: [
    "เก่งมากเลยจ้า!",
    "สุดยอดไปเลย!",
    "ถูกต้องนะคนเก่ง!",
    "เย้! ตอบถูกแล้ว!",
    "ฉลาดมากๆ เลย!"
  ],

  encourageThai: [
    "ไม่เป็นไรนะ ลองใหม่อีกครั้ง!",
    "ใกล้ถูกแล้ว ลองดูดีๆ นะคนเก่ง!",
    "สู้ๆ นะ ลองกดอีกอันดูสิ!"
  ]
};
