// Extra Kindergarten 3 -> Prathom 1 Readiness Worlds
// Adds: Brain & Logic World, Science & Life Skills World, Thai Numerals, Patterns, Clock, Opposites, Actions & More!

window.EXTRA_WORLDS = {
  extraSubjects: {
    brain: {
      title: "ฝึกสมอง & IQ อนุบาล 3",
      icon: "🧠",
      modes: [
        { id: "brain-shapes", emoji: "🔷", title: "รูปทรงเรขาคณิต", sub: "วงกลม สามเหลี่ยม สี่เหลี่ยม ดาว" },
        { id: "brain-clock", emoji: "⏰", title: "หัดดูนาฬิกา", sub: "เข็มสั้นชี้เลขไหน กี่โมงแล้ว?" },
        { id: "brain-days", emoji: "📅", title: "วันทั้ง 7 และสีประจำวัน", sub: "วันอาทิตย์ ถึง วันเสาร์" },
        { id: "brain-pattern", emoji: "🔄", title: "อนุกรมภาพ (IQ)", sub: "ภาพต่อไปคืออะไรเอ่ย?" },
        { id: "brain-odd", emoji: "🔍", title: "อะไรไม่เข้าพวก?", sub: "ฝึกสังเกตแยกกลุ่มสิ่งของ" },
        { id: "brain-opposites", emoji: "↔️", title: "คำตรงข้าม", sub: "ใหญ่–เล็ก ร้อน–เย็น กลางวัน–กลางคืน" }
      ]
    },
    science: {
      title: "วิทย์ & โลกน่ารู้",
      icon: "🌍",
      modes: [
        { id: "sci-animals", emoji: "🐾", title: "สัตว์น่ารู้ & อาหาร", sub: "สัตว์กินอะไรและอยู่ที่ไหน?" },
        { id: "sci-weather", emoji: "☀️", title: "อากาศ & ฤดูกาล", sub: "แดดออก ฝนตก กลางวัน กลางคืน" },
        { id: "sci-habits", emoji: "🪥", title: "สุขนิสัย & มารยาทดี", sub: "ดูแลตัวเองและสิ่งแวดล้อม" },
        { id: "sci-jobs", emoji: "👩‍⚕️", title: "อาชีพในฝัน", sub: "คุณครู คุณหมอ ตำรวจ นักบิน" }
      ]
    }
  },

  extraMathModes: [
    { id: "math-thai-num", emoji: "๑", title: "เลขไทย (๑–๑๐)", sub: "จับคู่เลขอารบิกกับเลขไทย" },
    { id: "math-missing", emoji: "❓", title: "เติมเลขที่หายไป", sub: "เรียงลำดับตัวเลข 1–20" }
  ],

  extraEnglishModes: [
    { id: "en-cat-actions", emoji: "🏃", title: "Actions (คำกริยาสนุกๆ)", sub: "Run, Eat, Sleep, Sing, Dance" },
    { id: "en-cat-daysWeather", emoji: "⛅", title: "Days & Weather (วัน & อากาศ)", sub: "Monday–Sunday, Sunny, Rainy" }
  ],

  extraEnglishCategories: {
    actions: [
      { word: "Run", thai: "วิ่ง", emoji: "🏃" },
      { word: "Walk", thai: "เดิน", emoji: "🚶" },
      { word: "Eat", thai: "กิน", emoji: "🍽️" },
      { word: "Drink", thai: "ดื่ม", emoji: "🥤" },
      { word: "Sleep", thai: "นอนหลับ", emoji: "😴" },
      { word: "Sing", thai: "ร้องเพลง", emoji: "🎤" },
      { word: "Dance", thai: "เต้นรำ", emoji: "💃" },
      { word: "Swim", thai: "ว่ายน้ำ", emoji: "🏊" },
      { word: "Read", thai: "อ่านหนังสือ", emoji: "📖" },
      { word: "Write", thai: "เขียนหนังสือ", emoji: "✍️" },
      { word: "Smile", thai: "ยิ้ม", emoji: "😊" },
      { word: "Clap", thai: "ปรบมือ", emoji: "👏" },
      { word: "Wash", thai: "ล้างมือ", emoji: "🧼" },
      { word: "Brush", thai: "แปรงฟัน", emoji: "🪥" }
    ],
    daysWeather: [
      { word: "Sunday", thai: "วันอาทิตย์", emoji: "❤️" },
      { word: "Monday", thai: "วันจันทร์", emoji: "💛" },
      { word: "Tuesday", thai: "วันอังคาร", emoji: "🩷" },
      { word: "Wednesday", thai: "วันพุธ", emoji: "💚" },
      { word: "Thursday", thai: "วันพฤหัสบดี", emoji: "🧡" },
      { word: "Friday", thai: "วันศุกร์", emoji: "🩵" },
      { word: "Saturday", thai: "วันเสาร์", emoji: "💜" },
      { word: "Sunny", thai: "แดดออก", emoji: "☀️" },
      { word: "Rainy", thai: "ฝนตก", emoji: "🌧️" },
      { word: "Cloudy", thai: "มีเมฆมาก", emoji: "☁️" },
      { word: "Windy", thai: "ลมพัดแรง", emoji: "💨" },
      { word: "Snowy", thai: "หิมะตก", emoji: "❄️" }
    ]
  },

  thaiNumerals: [
    { arabic: "1", thai: "๑", word: "หนึ่ง" },
    { arabic: "2", thai: "๒", word: "สอง" },
    { arabic: "3", thai: "๓", word: "สาม" },
    { arabic: "4", thai: "๔", word: "สี่" },
    { arabic: "5", thai: "๕", word: "ห้า" },
    { arabic: "6", thai: "๖", word: "หก" },
    { arabic: "7", thai: "๗", word: "เจ็ด" },
    { arabic: "8", thai: "๘", word: "แปด" },
    { arabic: "9", thai: "๙", word: "เก้า" },
    { arabic: "10", thai: "๑๐", word: "สิบ" }
  ],

  shapes: [
    { name: "วงกลม", eng: "Circle", svg: `<circle cx="60" cy="60" r="44" fill="#ff74c6" stroke="#2d223c" stroke-width="5"/>` },
    { name: "สี่เหลี่ยมจัตุรัส", eng: "Square", svg: `<rect x="18" y="18" width="84" height="84" rx="8" fill="#a855f7" stroke="#2d223c" stroke-width="5"/>` },
    { name: "สามเหลี่ยม", eng: "Triangle", svg: `<polygon points="60,14 106,100 14,100" fill="#facc15" stroke="#2d223c" stroke-width="5" stroke-linejoin="round"/>` },
    { name: "สี่เหลี่ยมผืนผ้า", eng: "Rectangle", svg: `<rect x="10" y="30" width="100" height="60" rx="8" fill="#38bdf8" stroke="#2d223c" stroke-width="5"/>` },
    { name: "วงรี", eng: "Oval", svg: `<ellipse cx="60" cy="60" rx="50" ry="34" fill="#34d399" stroke="#2d223c" stroke-width="5"/>` },
    { name: "รูปดาว", eng: "Star", svg: `<polygon points="60,10 73,42 108,45 81,68 90,102 60,84 30,102 39,68 12,45 47,42" fill="#fde047" stroke="#2d223c" stroke-width="4.5" stroke-linejoin="round"/>` },
    { name: "รูปหัวใจ", eng: "Heart", svg: `<path d="M60 102 C60 102 14 72 14 40 C14 22 28 14 42 18 C52 21 58 30 60 35 C62 30 68 21 78 18 C92 14 106 22 106 40 C106 72 60 102 60 102 Z" fill="#fb7185" stroke="#2d223c" stroke-width="5" stroke-linejoin="round"/>` },
    { name: "ข้าวหลามตัด", eng: "Diamond", svg: `<polygon points="60,10 104,60 60,110 16,60" fill="#c084fc" stroke="#2d223c" stroke-width="5" stroke-linejoin="round"/>` }
  ],

  daysOfWeek: [
    { day: "วันอาทิตย์", colorName: "สีแดง", hex: "#ef4444", speak: "วันอาทิตย์ สีแดง" },
    { day: "วันจันทร์", colorName: "สีเหลือง", hex: "#facc15", speak: "วันจันทร์ สีเหลือง" },
    { day: "วันอังคาร", colorName: "สีชมพู", hex: "#f472b6", speak: "วันอังคาร สีชมพู" },
    { day: "วันพุธ", colorName: "สีเขียว", hex: "#22c55e", speak: "วันพุธ สีเขียว" },
    { day: "วันพฤหัสบดี", colorName: "สีส้ม", hex: "#f97316", speak: "วันพฤหัสบดี สีส้ม" },
    { day: "วันศุกร์", colorName: "สีฟ้า", hex: "#38bdf8", speak: "วันศุกร์ สีฟ้า" },
    { day: "วันเสาร์", colorName: "สีม่วง", hex: "#a855f7", speak: "วันเสาร์ สีม่วง" }
  ],

  patterns: [
    { seq: ["🍎", "🍌", "🍎", "🍌", "🍎"], answer: "🍌", choices: ["🍌", "🍎", "🍇", "🍓"] },
    { seq: ["⭐", "🌙", "⭐", "🌙", "⭐"], answer: "🌙", choices: ["🌙", "⭐", "☀️", "☁️"] },
    { seq: ["🐱", "🐶", "🐱", "🐶", "🐱"], answer: "🐶", choices: ["🐶", "🐱", "🐰", "🐻"] },
    { seq: ["💜", "💜", "🩷", "💜", "💜"], answer: "🩷", choices: ["🩷", "💜", "💙", "💛"] },
    { seq: ["🚗", "🚌", "🚗", "🚌", "🚗"], answer: "🚌", choices: ["🚌", "🚗", "✈️", "🚂"] },
    { seq: ["🌸", "🌳", "🌸", "🌳", "🌸"], answer: "🌳", choices: ["🌳", "🌸", "🍎", "🍄"] },
    { seq: ["🎀", "👑", "🎀", "👑", "🎀"], answer: "👑", choices: ["👑", "🎀", "⭐", "💎"] },
    { seq: ["🍓", "🍓", "🍉", "🍓", "🍓"], answer: "🍉", choices: ["🍉", "🍓", "🍊", "🍌"] },
    { seq: ["🐥", "🐸", "🐥", "🐸", "🐥"], answer: "🐸", choices: ["🐸", "🐥", "🐟", "🐢"] },
    { seq: ["☀️", "🌧️", "☀️", "🌧️", "☀️"], answer: "🌧️", choices: ["🌧️", "☀️", "🌈", "❄️"] }
  ],

  oddOneOut: [
    { prompt: "อันไหนไม่ใช่สัตว์?", speak: "อันไหนไม่ใช่สัตว์เอ่ย", items: ["🐱", "🐶", "🐰", "🚗"], answer: "🚗" },
    { prompt: "อันไหนไม่ใช่ผลไม้?", speak: "อันไหนไม่ใช่ผลไม้เอ่ย", items: ["🍎", "🍌", "🍇", "✏️"], answer: "✏️" },
    { prompt: "อันไหนไม่ใช่ยานพาหนะ?", speak: "อันไหนไม่ใช่ยานพาหนะเอ่ย", items: ["🚗", "🚌", "✈️", "🐘"], answer: "🐘" },
    { prompt: "อันไหนไม่ใช่อุปกรณ์การเรียน?", speak: "อันไหนไม่ใช่อุปกรณ์การเรียนเอ่ย", items: ["✏️", "📖", "🎒", "🍉"], answer: "🍉" },
    { prompt: "อันไหนไม่ได้อยู่บนท้องฟ้า?", speak: "อันไหนไม่ได้อยู่บนท้องฟ้าเอ่ย", items: ["☀️", "🌙", "☁️", "🐟"], answer: "🐟" },
    { prompt: "อันไหนกินไม่ได้?", speak: "อันไหนกินไม่ได้เอ่ย", items: ["🎂", "🍦", "🍕", "👟"], answer: "👟" },
    { prompt: "อันไหนไม่ใช่สัตว์น้ำ?", speak: "อันไหนไม่ใช่สัตว์น้ำเอ่ย", items: ["🐟", "🦀", "🐳", "🦁"], answer: "🦁" },
    { prompt: "อันไหนไม่ใช่ดอกไม้หรือต้นไม้?", speak: "อันไหนไม่ใช่ดอกไม้หรือต้นไม้เอ่ย", items: ["🌸", "🌻", "🌳", "🚂"], answer: "🚂" }
  ],

  opposites: [
    { prompt: "ตรงข้ามกับ 'ใหญ่' คืออะไร?", emoji: "🐘", word: "ใหญ่", answer: "เล็ก", speak: "คำตรงข้ามกับคำว่า ใหญ่ คืออะไรเอ่ย", distractors: ["สูง", "ร้อน", "เร็ว"] },
    { prompt: "ตรงข้ามกับ 'ร้อน' คืออะไร?", emoji: "🔥", word: "ร้อน", answer: "เย็น", speak: "คำตรงข้ามกับคำว่า ร้อน คืออะไรเอ่ย", distractors: ["ใหญ่", "หนัก", "สว่าง"] },
    { prompt: "ตรงข้ามกับ 'กลางวัน' คืออะไร?", emoji: "☀️", word: "กลางวัน", answer: "กลางคืน", speak: "คำตรงข้ามกับคำว่า กลางวัน คืออะไรเอ่ย", distractors: ["ฝนตก", "หนาว", "เช้า"] },
    { prompt: "ตรงข้ามกับ 'สูง' คืออะไร?", emoji: "🦒", word: "สูง", answer: "เตี้ย", speak: "คำตรงข้ามกับคำว่า สูง คืออะไรเอ่ย", distractors: ["ยาว", "อ้วน", "เร็ว"] },
    { prompt: "ตรงข้ามกับ 'เร็ว' คืออะไร?", emoji: "🐇", word: "เร็ว", answer: "ช้า", speak: "คำตรงข้ามกับคำว่า เร็ว คืออะไรเอ่ย", distractors: ["เล็ก", "เย็น", "เบา"] },
    { prompt: "ตรงข้ามกับ 'มีความสุข' คืออะไร?", emoji: "😊", word: "มีความสุข", answer: "เสียใจ", speak: "คำตรงข้ามกับคำว่า มีความสุข คืออะไรเอ่ย", distractors: ["อิ่ม", "ง่วง", "ใจดี"] },
    { prompt: "ตรงข้ามกับ 'หนัก' คืออะไร?", emoji: "🪨", word: "หนัก", answer: "เบา", speak: "คำตรงข้ามกับคำว่า หนัก คืออะไรเอ่ย", distractors: ["เล็ก", "ช้า", "เตี้ย"] },
    { prompt: "ตรงข้ามกับ 'สะอาด' คืออะไร?", emoji: "✨", word: "สะอาด", answer: "สกปรก", speak: "คำตรงข้ามกับคำว่า สะอาด คืออะไรเอ่ย", distractors: ["หอม", "สวย", "ใหม่"] }
  ],

  scienceAnimals: [
    { prompt: "กระต่ายชอบกินอะไรเอ่ย?", emoji: "🐰", speak: "กระต่ายชอบกินอะไรเอ่ย", answer: "🥕 แคร์รอต", distractors: ["🦴 กระดูก", "🐟 ปลา", "🍯 น้ำผึ้ง"] },
    { prompt: "ลิงชอบกินผลไม้อะไร?", emoji: "🐒", speak: "ลิงชอบกินผลไม้อะไรเอ่ย", answer: "🍌 กล้วย", distractors: ["🐟 ปลา", "🦴 กระดูก", "🌾 ข้าวเปลือก"] },
    { prompt: "แพนด้าชอบกินอะไร?", emoji: "🐼", speak: "แพนด้าชอบกินอะไรเอ่ย", answer: "🎋 ใบไผ่", distractors: ["🧀 ชีส", "🐟 ปลา", "🥕 แคร์รอต"] },
    { prompt: "สัตว์ตัวไหนอาศัยอยู่ในน้ำ?", emoji: "🌊", speak: "สัตว์ตัวไหนอาศัยอยู่ในน้ำเอ่ย", answer: "🐟 ปลา", distractors: ["🐘 ช้าง", "🦁 สิงโต", "🦒 ยีราฟ"] },
    { prompt: "สัตว์ตัวไหนบินได้บนท้องฟ้า?", emoji: "☁️", speak: "สัตว์ตัวไหนบินได้บนท้องฟ้าเอ่ย", answer: "🐦 นก", distractors: ["🐢 เต่า", "🐷 หมู", "🐄 วัว"] },
    { prompt: "สัตว์ตัวไหนให้นมเราดื่ม?", emoji: "🥛", speak: "สัตว์ตัวไหนให้นมเราดื่มเอ่ย", answer: "🐄 แม่วัว", distractors: ["🐍 งู", "🐸 กบ", "🐟 ปลา"] },
    { prompt: "สัตว์ตัวไหนออกไข่ให้เรากิน?", emoji: "🥚", speak: "สัตว์ตัวไหนออกไข่ให้เรากินเอ่ย", answer: "🐔 แม่ไก่", distractors: ["🐶 หมา", "🐱 แมว", "🐘 ช้าง"] },
    { prompt: "ผึ้งน้อยผลิตอะไรให้เรา?", emoji: "🐝", speak: "ผึ้งน้อยผลิตอะไรให้เราเอ่ย", answer: "🍯 น้ำผึ้ง", distractors: ["🥛 นมสด", "🧀 ชีส", "🍞 ขนมปัง"] }
  ],

  scienceWeather: [
    { prompt: "ฝนตกเราควรพกอะไรไปด้วย?", emoji: "🌧️", speak: "เวลาฝนตก เราควรพกอะไรไปด้วยเอ่ย", answer: "☂️ ร่ม", distractors: ["🕶️ แว่นกันแดด", "🍦 ไอศกรีม", "🪁 ว่าว"] },
    { prompt: "ตอนกลางคืนเราจะเห็นอะไรบนฟ้า?", emoji: "🌃", speak: "ตอนกลางคืน เราจะเห็นอะไรบนท้องฟ้าเอ่ย", answer: "🌙 พระจันทร์และดาว", distractors: ["☀️ พระอาทิตย์", "🌈 สายรุ้ง", "🌻 ดอกทานตะวัน"] },
    { prompt: "ตอนกลางวันท้องฟ้าสว่างเพราะอะไร?", emoji: "🌤️", speak: "ตอนกลางวันท้องฟ้าสว่างเพราะอะไรเอ่ย", answer: "☀️ พระอาทิตย์", distractors: ["🌙 พระจันทร์", "❄️ หิมะ", "⚡ ฟ้าผ่า"] },
    { prompt: "อากาศหนาวเราควรใส่อะไร?", emoji: "❄️", speak: "เวลาอากาศหนาว เราควรใส่อะไรเอ่ย", answer: "🧥 เสื้อกันหนาว", distractors: ["🩳 กางเกงขาสั้น", "🩱 ชุดว่ายน้ำ", "🕶️ แว่นกันแดด"] },
    { prompt: "หลังฝนตกและแดดออก มักจะเกิดอะไรสวยๆ?", emoji: "🌦️", speak: "หลังฝนตกและมีแดดออก มักจะเกิดอะไรสวยๆ บนท้องฟ้า", answer: "🌈 สายรุ้ง", distractors: ["❄️ หิมะ", "🌋 ภูเขาไฟ", "🌙 พระจันทร์"] },
    { prompt: "ต้นไม้ต้องการอะไรเพื่อให้เติบโต?", emoji: "🌱", speak: "ต้นไม้ต้องการอะไรเพื่อให้เติบโตเอ่ย", answer: "💧 น้ำและแสงแดด", distractors: ["🍬 ลูกอม", "🧸 ตุ๊กตา", "👟 รองเท้า"] }
  ],

  scienceHabits: [
    { prompt: "ก่อนกินข้าวทุกครั้งเราต้องทำอะไร?", emoji: "🍽️", speak: "ก่อนกินข้าวทุกครั้ง เราต้องทำอะไรเอ่ย", answer: "🧼 ล้างมือให้สะอาด", distractors: ["😴 นอนหลับ", "⚽ เตะบอล", "📺 ดูทีวี"] },
    { prompt: "ก่อนเข้านอนเราต้องทำอะไรให้ฟันสะอาด?", emoji: "🦷", speak: "ก่อนเข้านอน เราต้องทำอะไรให้ฟันสะอาดเอ่ย", answer: "🪥 แปรงฟัน", distractors: ["🍬 กินลูกอม", "🎨 ระบายสี", "🏃 วิ่งเล่น"] },
    { prompt: "เมื่อมีขยะเราควรทิ้งที่ไหน?", emoji: "🍌", speak: "เมื่อมีขยะ เราควรทิ้งที่ไหนเอ่ย", answer: "🗑️ ถังขยะ", distractors: ["🛣️ บนถนน", "🌊 ในแม่น้ำ", "🛏️ บนเตียง"] },
    { prompt: "เมื่อผู้ใหญ่ให้ของ เราควรพูดว่าอะไร?", emoji: "🎁", speak: "เมื่อผู้ใหญ่ให้ของ เราควรพูดว่าอะไรเอ่ย", answer: "🙏 ขอบคุณค่ะ", distractors: ["👋 บ๊ายบาย", "😴 ฝันดีค่ะ", "🏃 ไปก่อนนะ"] },
    { prompt: "อาหารชนิดไหนมีประโยชน์ต่อร่างกาย?", emoji: "💪", speak: "อาหารชนิดไหนมีประโยชน์ต่อร่างกายมากที่สุดเอ่ย", answer: "🥦 ผัก ผลไม้ นม", distractors: ["🍬 ลูกอมเยอะๆ", "🥤 น้ำอัดลม", "🍟 ขนมกรุบกรอบ"] },
    { prompt: "เมื่อเดินชนเพื่อนโดยไม่ตั้งใจ ควรพูดอะไร?", emoji: "🤝", speak: "เมื่อเดินชนเพื่อนโดยไม่ตั้งใจ เราควรพูดว่าอะไรเอ่ย", answer: "🙏 ขอโทษนะ", distractors: ["😆 หัวเราะ", "🏃 วิ่งหนี", "😡 โกรธ"] }
  ],

  scienceJobs: [
    { prompt: "ใครคอยสอนหนังสือเราที่โรงเรียน?", emoji: "🏫", speak: "ใครคอยสอนหนังสือเราที่โรงเรียนเอ่ย", answer: "👩‍🏫 คุณครู", distractors: ["👨‍🍳 พ่อครัว", "🚒 นักดับเพลิง", "✈️ นักบิน"] },
    { prompt: "เวลาไม่สบายเราต้องไปหาใคร?", emoji: "🏥", speak: "เวลาไม่สบาย เราต้องไปหาใครเอ่ย", answer: "👩‍⚕️ คุณหมอ", distractors: ["👮 ตำรวจ", "👩‍🏫 คุณครู", "👨‍🌾 ชาวนา"] },
    { prompt: "ใครช่วยดับไฟเวลาเกิดไฟไหม้?", emoji: "🔥", speak: "ใครช่วยดับไฟเวลาเกิดไฟไหม้เอ่ย", answer: "🧑‍🚒 นักดับเพลิง", distractors: ["👨‍🍳 พ่อครัว", "👩‍⚕️ คุณหมอ", "🧑‍🎨 จิตรกร"] },
    { prompt: "ใครทำอาหารอร่อยๆ ในร้านอาหาร?", emoji: "🍳", speak: "ใครทำอาหารอร่อยๆ ในร้านอาหารเอ่ย", answer: "👨‍🍳 พ่อครัว", distractors: ["👮 ตำรวจ", "✈️ นักบิน", "🧑‍🚒 นักดับเพลิง"] },
    { prompt: "ใครช่วยจับผู้ร้ายและดูแลความปลอดภัย?", emoji: "🚓", speak: "ใครช่วยจับผู้ร้ายและดูแลความปลอดภัยเอ่ย", answer: "👮 ตำรวจ", distractors: ["👨‍🌾 ชาวนา", "👩‍🏫 คุณครู", "👨‍🍳 พ่อครัว"] },
    { prompt: "ใครเป็นคนปลูกข้าวให้เรากิน?", emoji: "🌾", speak: "ใครเป็นคนปลูกข้าวให้เรากินเอ่ย", answer: "👨‍🌾 ชาวนา", distractors: ["👩‍🚀 นักบินอวกาศ", "👩‍⚕️ คุณหมอ", "👮 ตำรวจ"] },
    { prompt: "ใครเป็นคนขับเครื่องบินพาเราเที่ยว?", emoji: "✈️", speak: "ใครเป็นคนขับเครื่องบินพาเราเที่ยวเอ่ย", answer: "👨‍✈️ นักบิน", distractors: ["👨‍🍳 พ่อครัว", "🧑‍🚒 นักดับเพลิง", "👨‍🌾 ชาวนา"] }
  ],

  extraStickers: [
    { id: "bow", emoji: "🎀", name: "โบว์คุโรมิ" },
    { id: "castle", emoji: "🏰", name: "ปราสาทเจ้าหญิง" },
    { id: "mermaid", emoji: "🧜‍♀️", name: "นางเงือกน้อย" },
    { id: "fairy", emoji: "🧚‍♀️", name: "นางฟ้าใจดี" },
    { id: "kitty", emoji: "🐱", name: "ลูกแมวเหมียว" },
    { id: "bunny", emoji: "🐰", name: "น้องกระต่าย" },
    { id: "strawberry", emoji: "🍓", name: "สตรอว์เบอร์รี" },
    { id: "cake", emoji: "🎂", name: "เค้กวันเกิด" },
    { id: "gem", emoji: "💎", name: "เพชรวิเศษ" },
    { id: "balloon", emoji: "🎈", name: "ลูกโป่งสีสวย" },
    { id: "teddy", emoji: "🧸", name: "น้องหมีเท็ดดี้" },
    { id: "wand", emoji: "🪄", name: "ไม้คทาวิเศษ" }
  ]
};
