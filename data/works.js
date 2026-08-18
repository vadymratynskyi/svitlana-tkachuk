/* ============================================================
   КАРТИНИ
   ------------------------------------------------------------
   ЩОБ ДОДАТИ НОВУ РОБОТУ:
   1. Покладіть фото у теку  images/works/
   2. Скопіюйте один блок { ... } нижче разом з комою
   3. Впишіть свої дані — і все, сайт її покаже.

   Нові роботи додавайте НАГОРУ списку — вони з'являться першими.

   Поле "series" має збігатися з одним із ключів у SERIES (нижче).
   Поле "status" — одне з: "available", "sold", "private" або "" (нічого не показувати).
   Поле "image" — шлях до фото. Якщо залишити "" — покажеться заглушка.

   ------------------------------------------------------------
   ⚠  УВАГА — ЩО ТУТ ТРЕБА ПЕРЕВІРИТИ

   Роботи нижче взято з публікацій про художницю. Тому:

   • НАЗВИ — робочі, описові, крім «Вечоріє»: ця назва прочитана
     з музейної етикетки на фото виставки, разом з роком і розміром.
     Решту назв треба замінити на авторські.
   • РІК і РОЗМІР — де невідомі, залишені порожніми (сайт їх не показує).
   • ТЕХНІКА — де немає етикетки, визначена на око (олія, полотно).
   • STATUS — порожній: не вказуємо «доступна» чи «продана», поки не знаємо.
   • ЯКІСТЬ ФОТО — кадри з публікацій, 480–1600 px. Авторські фото робіт
     будуть помітно кращими.

   ⚠  ЧОТИРИ ПЕРШІ РОБОТИ (2025) — ІНШЕ ДЖЕРЕЛО, НАДІЙНІШЕ.
   Це кадри з альбому, який надіслала сама художниця: персональна
   виставка «Мистецтво під час війни», Кременецький краєзнавчий музей,
   24 жовтня 2025. Назви й роки прочитані з музейних етикеток поруч із
   роботами, тому вони справжні — окрім «Ластівок»: там етикетка на фото
   розмита, назва наша, робоча. Техніка й розміри на етикетках не
   вказані, тому порожні. Фото вирівняні з ракурсу (перспектива),
   колір не чіпали.

   ЗВІДКИ ЯКА РОБОТА (щоб художниці було легше впізнати):
   • vechoriie-2022 — фото з персональної виставки «Незалежна Україна»
     (музей Юліуша Словацького, 2022), сайт mjsk.te.ua; вирізано з кадру
     експозиції, підпис на етикетці: «Вечоріє», 2022р., 40x60, полотно, олія.
   • zymova-panorama-krementsya, malvy-pid-zamkovoyu-goroyu, stari-khramy,
     derevyana-tserkva — з публікації «Терену» від 27.09.2018 про персональну
     виставку «Емоції та колір» у Рівненському обласному краєзнавчому музеї.
   • vulytsia-pid-zamkovoyu-goroyu, kremenets-zymovyi-vechir,
     stare-misto-pid-goroyu-bona, kremenetski-khramy — фоторепортаж «Терену»
     від 04.05.2020.
   • kvitkovyi-rozpys — інтерв'ю «Вільного життя», 06.2023.
   ============================================================ */

window.WORKS = [

  {
    image:  "images/works/pamyat-sadu-2025.jpg",
    title:  { uk: "Пам'ять саду", en: "Memory of the Garden" },
    year:   2025,
    medium: { uk: "", en: "" },
    size:   "",
    series: "war",
    status: "",
    description: {
      uk: "З персональної виставки «Мистецтво під час війни», Кременецький краєзнавчий музей, 2025.",
      en: "From the solo exhibition “Art in Time of War”, Kremenets Museum of Local History, 2025."
    }
  },

  {
    image:  "images/works/papirushky-2025.jpg",
    title:  { uk: "Папірушки", en: "Paper Apples" },
    year:   2025,
    medium: { uk: "", en: "" },
    size:   "",
    series: "war",
    status: "",
    description: {
      uk: "З персональної виставки «Мистецтво під час війни», Кременецький краєзнавчий музей, 2025.",
      en: "From the solo exhibition “Art in Time of War”, Kremenets Museum of Local History, 2025."
    }
  },

  {
    image:  "images/works/tsina-khliba-2025.jpg",
    title:  { uk: "Ціна хліба", en: "The Price of Bread" },
    year:   2025,
    medium: { uk: "", en: "" },
    size:   "",
    series: "war",
    status: "",
    description: {
      uk: "З персональної виставки «Мистецтво під час війни», Кременецький краєзнавчий музей, 2025.",
      en: "From the solo exhibition “Art in Time of War”, Kremenets Museum of Local History, 2025."
    }
  },

  {
    image:  "images/works/lastivky-2025.jpg",
    title:  { uk: "Ластівки", en: "Swallows" },
    year:   2025,
    medium: { uk: "", en: "" },
    size:   "",
    series: "war",
    status: "",
    description: {
      uk: "З персональної виставки «Мистецтво під час війни», Кременецький краєзнавчий музей, 2025. Назва робоча: етикетку на фото не вдалося прочитати.",
      en: "From the solo exhibition “Art in Time of War”, Kremenets Museum of Local History, 2025. Working title: the label in the photograph could not be read."
    }
  },

  {
    image:  "images/works/vechoriie-2022.jpg",
    title:  { uk: "Вечоріє", en: "Evening Falls" },
    year:   2022,
    medium: { uk: "Полотно, олія",     en: "Oil on canvas" },
    size:   "40 × 60 см",
    series: "cityscape",
    status: "",
    description: {
      uk: "Показана на персональній виставці «Незалежна Україна» в музеї Юліуша Словацького, 2022.",
      en: "Shown at the solo exhibition “Independent Ukraine” at the Juliusz Słowacki Museum, 2022."
    }
  },

  {
    image:  "images/works/zymova-panorama-krementsya.jpg",
    title:  { uk: "Зимова панорама Кременця", en: "Winter panorama of Kremenets" },
    year:   "",
    medium: { uk: "Полотно, олія",     en: "Oil on canvas" },
    size:   "",
    series: "cityscape",
    status: "",
    description: { uk: "", en: "" }
  },

  {
    image:  "images/works/malvy-pid-zamkovoyu-goroyu.jpg",
    title:  { uk: "Мальви під замковою горою", en: "Hollyhocks below the castle hill" },
    year:   "",
    medium: { uk: "Полотно, олія",     en: "Oil on canvas" },
    size:   "",
    series: "cityscape",
    status: "",
    description: { uk: "", en: "" }
  },

  {
    image:  "images/works/stari-khramy.jpg",
    title:  { uk: "Старі храми", en: "Old churches" },
    year:   "",
    medium: { uk: "Полотно, олія",     en: "Oil on canvas" },
    size:   "",
    series: "cityscape",
    status: "",
    description: { uk: "", en: "" }
  },

  {
    image:  "images/works/derevyana-tserkva.jpg",
    title:  { uk: "Дерев'яна церква", en: "Wooden church" },
    year:   "",
    medium: { uk: "Полотно, олія",     en: "Oil on canvas" },
    size:   "",
    series: "landscape",
    status: "",
    description: { uk: "", en: "" }
  },

  {
    image:  "images/works/vulytsia-pid-zamkovoyu-goroyu.jpg",
    title:  { uk: "Вулиця під замковою горою", en: "Street below the castle hill" },
    year:   "",
    medium: { uk: "Олія, полотно",      en: "Oil on canvas" },
    size:   "",
    series: "cityscape",
    status: "",
    description: { uk: "", en: "" }
  },

  {
    image:  "images/works/kremenets-zymovyi-vechir.jpg",
    title:  { uk: "Кременець. Зимовий вечір", en: "Kremenets. Winter evening" },
    year:   "",
    medium: { uk: "Олія, полотно",      en: "Oil on canvas" },
    size:   "",
    series: "cityscape",
    status: "",
    description: { uk: "", en: "" }
  },

  {
    image:  "images/works/stare-misto-pid-goroyu-bona.jpg",
    title:  { uk: "Старе місто під горою Бона", en: "The old town below Bona Hill" },
    year:   "",
    medium: { uk: "Олія, полотно",      en: "Oil on canvas" },
    size:   "",
    series: "cityscape",
    status: "",
    description: { uk: "", en: "" }
  },

  {
    image:  "images/works/kremenetski-khramy.jpg",
    title:  { uk: "Кременецькі храми", en: "Churches of Kremenets" },
    year:   "",
    medium: { uk: "Олія, полотно",      en: "Oil on canvas" },
    size:   "",
    series: "cityscape",
    status: "",
    description: { uk: "", en: "" }
  },

  {
    image:  "images/works/kvitkovyi-rozpys.jpg",
    title:  { uk: "Квітковий розпис", en: "Floral painting" },
    year:   "",
    medium: { uk: "Розпис по металу",   en: "Painted metal" },
    size:   "",
    series: "decor",
    status: "",
    description: {
      uk: "Квітковий орнамент на побутовому предметі — та сама техніка, якою художниця розписує ящики з-під набоїв для благодійних аукціонів на підтримку ЗСУ.",
      en: "A floral ornament on an everyday object — the same technique the artist uses on ammunition boxes painted for charity auctions in support of the Ukrainian army."
    }
  }

];


/* ============================================================
   СЕРІЇ (кнопки-фільтри над галереєю)
   ------------------------------------------------------------
   "key" — коротке слово латинкою, яке ви пишете в полі "series" у картині.
   Кнопка з'являється лише тоді, коли в списку вище є хоч одна така робота,
   тому зайві серії тут нікому не заважають — вони чекають своїх картин.
   ============================================================ */

window.SERIES = [
  { key: "all",       label: { uk: "Усі роботи",      en: "All works" } },
  { key: "cityscape", label: { uk: "Кременець",       en: "Kremenets" } },
  { key: "landscape", label: { uk: "Пейзаж",          en: "Landscape" } },
  { key: "still-life",label: { uk: "Натюрморт",       en: "Still life" } },
  { key: "portrait",  label: { uk: "Портрет",         en: "Portrait" } },
  { key: "decor",     label: { uk: "Розпис",          en: "Painted objects" } },
  { key: "war",       label: { uk: "Під час війни",   en: "In wartime" } }
];


/* ============================================================
   ГОЛОВНЕ ФОТО НА ПЕРШОМУ ЕКРАНІ
   Впишіть шлях до найкращої роботи, напр. "images/works/moya-robota.jpg"
   Порожньо = заглушка.
   ============================================================ */

window.HERO_IMAGE = "images/works/vechoriie-2022.jpg";

/* Фото художниці для розділу «Про авторку». Порожньо = заглушка.
   Друге фото — svitlana-tkachuk-portret.jpg (кадр з новин, гірша якість). */
window.PORTRAIT_IMAGE = "images/works/svitlana-tkachuk-portret-2018.jpg";
