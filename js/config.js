// ============================================================
//  НАСТРОЙКИ САЙТА — меняйте только значения в кавычках.
//  Пустое значение ("") = блок просто не показывается.
//  Тексты, зависящие от языка, заданы тремя вариантами: ru, uz, en.
// ============================================================
window.PROENG = {
  brand: "ProENG",

  teacher: {
    name: { ru: "Имя Фамилия", uz: "Ism Familiya", en: "First Last" },   // ← ваше имя
    role: {
      ru: "IELTS-инструктор, основатель ProENG",
      uz: "IELTS instruktori, ProENG asoschisi",
      en: "IELTS instructor, founder of ProENG"
    },
    photo: "",        // ← путь к фото, например "img/me.jpg"
    ielts: "",        // ← ваш балл, например "8.5"
    bio: {
      ru: [
        "Я преподаю IELTS в Ташкенте: веду индивидуальные занятия в собственном учебном центре ProENG и преподаю в частной школе.",
        "Окончил Westminster International University in Tashkent по направлению Business Management, специализация — маркетинг.",
        "На занятиях мы не проходим учебник подряд. Каждое занятие построено вокруг ваших слабых мест, целевого балла и даты экзамена."
      ],
      uz: [
        "Men Toshkentda IELTS dan dars beraman: o‘zimning ProENG o‘quv markazimda individual darslar o‘taman va xususiy maktabda o‘qitaman.",
        "Toshkentdagi Xalqaro Vestminster Universitetini Business Management yo‘nalishi, marketing ixtisosligi bo‘yicha tamomlaganman.",
        "Darslarda darslikni boshidan oxirigacha o‘tmaymiz. Har bir dars sizning zaif tomonlaringiz, maqsadli ballingiz va imtihon sanangiz asosida quriladi."
      ],
      en: [
        "I teach IELTS in Tashkent: individual lessons at my own learning centre, ProENG, and classes at a private school.",
        "I graduated from Westminster International University in Tashkent in Business Management, specialising in marketing.",
        "We do not work through a textbook page by page. Each lesson is built around your weak points, your target band and your exam date."
      ]
    },
    facts: {
      ru: ["Выпускник WIUT (Business Management, Marketing)", "Только индивидуальный формат: один ученик, один план", "Преподаю в собственном центре и в частной школе"],
      uz: ["WIUT bitiruvchisi (Business Management, Marketing)", "Faqat individual format: bitta o‘quvchi, bitta reja", "O‘z markazimda va xususiy maktabda dars beraman"],
      en: ["WIUT graduate (Business Management, Marketing)", "Individual format only: one student, one plan", "Teaching at my own centre and at a private school"]
    }
  },

  // Контакты. Telegram — только имя пользователя, без @ и без ссылки.
  telegram: "",
  phone: "",
  instagram: ""
};
