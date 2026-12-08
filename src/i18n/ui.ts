import type { LocaleCode } from "./locales";

export interface UiStrings {
  nav: {
    mobs: string;
    biomes: string;
    structures: string;
    items: string;
    blocks: string;
    menu: string;
    hideDock: string;
    showDock: string;
  };
  search: {
    placeholder: string;
    nothingFound: string;
    categories: Record<string, string>;
  };
  theme: {
    toDark: string;
    toLight: string;
  };
  toasts: {
    copied: string;
    brokenLink: string;
  };
  filters: {
    all: string;
    empty: string;
    sections: Record<string, string>;
    rarities: Record<string, string>;
  };
  notFound: {
    header: string;
    subtitle: string;
    desc: string;
    mainPage: string;
  };
  structures: Record<string, string>;
  backToTop: string;
  copyCode: string;
  copied: string;
  brokenLinkTitle: string;
  languageLabel: string;
}

export const UI_STRINGS: Record<LocaleCode, UiStrings> = {
  en: {
    nav: {
      mobs: "Mobs",
      biomes: "Biomes",
      structures: "Structures",
      items: "Items",
      blocks: "Blocks",
      menu: "Menu",
      hideDock: "Hide navigation",
      showDock: "Show navigation",
    },
    search: {
      placeholder: "Search",
      nothingFound: "Nothing found",
      categories: {
        Mob: "Mob",
        Boss: "Boss",
        Biome: "Biome",
        Structure: "Structure",
        Item: "Item",
        Block: "Block",
      },
    },
    theme: {
      toDark: "Switch to dark theme",
      toLight: "Switch to light theme",
    },
    toasts: {
      copied: "Copied to clipboard",
      brokenLink: "This page or file is not available yet",
    },
    filters: {
      all: "All",
      empty: "No entries match the selected filter.",
      sections: {
        "Passive Mobs": "Passive",
        "Tamable Mobs": "Tamable",
        "Neutral Mobs": "Neutral",
        "Hostile Mobs": "Hostile",
        "Utility Mobs": "Utility",
        Bosses: "Bosses",
        "Special Items & Progression": "Special",
        Culinary: "Culinary",
      },
      rarities: {
        All: "All",
        Unique: "Unique",
        Legendary: "Legendary",
        Mythical: "Mythical",
      },
    },
    notFound: {
      header: "Chunk Not Found",
      subtitle: "You wandered beyond the world border",
      desc: "The page you are looking for doesn't exist, was moved, or hasn't been discovered yet. Use the search bar above or jump back to a known biome.",
      mainPage: "Main Page",
    },
    structures: {
      "/structures/small_stable": "Small Stable",
      "/structures/forest_apiary": "Forest Apiary",
      "/structures/bear_den": "Bear Den",
      "/structures/river_hut": "River Hut",
    },
    backToTop: "Back to top",
    copyCode: "Copy",
    copied: "Copied!",
    brokenLinkTitle: "Link is broken or page does not exist",
    languageLabel: "Language",
  },

  ru: {
    nav: {
      mobs: "Мобы",
      biomes: "Биомы",
      structures: "Структуры",
      items: "Предметы",
      blocks: "Блоки",
      menu: "Меню",
      hideDock: "Скрыть панель",
      showDock: "Показать панель",
    },
    search: {
      placeholder: "Поиск",
      nothingFound: "Ничего не найдено",
      categories: {
        Mob: "Моб",
        Boss: "Босс",
        Biome: "Биом",
        Structure: "Структура",
        Item: "Предмет",
        Block: "Блок",
      },
    },
    theme: {
      toDark: "Включить тёмную тему",
      toLight: "Включить светлую тему",
    },
    toasts: {
      copied: "Скопировано в буфер обмена",
      brokenLink: "Эта страница или файл пока недоступны",
    },
    filters: {
      all: "Все",
      empty: "Нет записей по выбранному фильтру.",
      sections: {
        "Passive Mobs": "Пассивные",
        "Tamable Mobs": "Приручаемые",
        "Neutral Mobs": "Нейтральные",
        "Hostile Mobs": "Враждебные",
        "Utility Mobs": "Вспомогательные",
        Bosses: "Боссы",
        "Special Items & Progression": "Особые",
        Culinary: "Кулинария",
      },
      rarities: {
        All: "Все",
        Unique: "Уникальные",
        Legendary: "Легендарные",
        Mythical: "Мифические",
      },
    },
    notFound: {
      header: "Чанк не найден",
      subtitle: "Вы забрели за границу мира",
      desc: "Страница, которую вы ищете, не существует, была перемещена или ещё не открыта. Воспользуйтесь поиском выше или вернитесь в знакомый биом.",
      mainPage: "На главную",
    },
    structures: {
      "/structures/small_stable": "Малая конюшня",
      "/structures/forest_apiary": "Лесная пасека",
      "/structures/bear_den": "Медвежья берлога",
      "/structures/river_hut": "Речная хижина",
    },
    backToTop: "Наверх",
    copyCode: "Копировать",
    copied: "Скопировано!",
    brokenLinkTitle: "Ссылка нерабочая или страница не существует",
    languageLabel: "Язык",
  },

  uk: {
    nav: {
      mobs: "Моби",
      biomes: "Біоми",
      structures: "Структури",
      items: "Предмети",
      blocks: "Блоки",
      menu: "Меню",
      hideDock: "Сховати панель",
      showDock: "Показати панель",
    },
    search: {
      placeholder: "Пошук",
      nothingFound: "Нічого не знайдено",
      categories: {
        Mob: "Моб",
        Boss: "Бос",
        Biome: "Біом",
        Structure: "Структура",
        Item: "Предмет",
        Block: "Блок",
      },
    },
    theme: {
      toDark: "Увімкнути темну тему",
      toLight: "Увімкнути світлу тему",
    },
    toasts: {
      copied: "Скопійовано в буфер обміну",
      brokenLink: "Ця сторінка або файл поки недоступні",
    },
    filters: {
      all: "Усі",
      empty: "Немає записів за обраним фільтром.",
      sections: {
        "Passive Mobs": "Пасивні",
        "Tamable Mobs": "Приручувані",
        "Neutral Mobs": "Нейтральні",
        "Hostile Mobs": "Ворожі",
        "Utility Mobs": "Допоміжні",
        Bosses: "Боси",
        "Special Items & Progression": "Особливі",
        Culinary: "Кулінарія",
      },
      rarities: {
        All: "Усі",
        Unique: "Унікальні",
        Legendary: "Легендарні",
        Mythical: "Міфічні",
      },
    },
    notFound: {
      header: "Чанк не знайдено",
      subtitle: "Ви зайшли за межу світу",
      desc: "Сторінка, яку ви шукаєте, не існує, була переміщена або ще не відкрита. Скористайтеся пошуком вище або поверніться у знайомий біом.",
      mainPage: "На головну",
    },
    structures: {
      "/structures/small_stable": "Мала стайня",
      "/structures/forest_apiary": "Лісова пасіка",
      "/structures/bear_den": "Ведмежий барліг",
      "/structures/river_hut": "Річкова хатина",
    },
    backToTop: "Догори",
    copyCode: "Копіювати",
    copied: "Скопійовано!",
    brokenLinkTitle: "Посилання недійсне або сторінка не існує",
    languageLabel: "Мова",
  },

  be: {
    nav: {
      mobs: "Мобы",
      biomes: "Біёмы",
      structures: "Структуры",
      items: "Прадметы",
      blocks: "Блокі",
      menu: "Меню",
      hideDock: "Схаваць панэль",
      showDock: "Паказаць панэль",
    },
    search: {
      placeholder: "Пошук",
      nothingFound: "Нічога не знойдзена",
      categories: {
        Mob: "Моб",
        Boss: "Бос",
        Biome: "Біём",
        Structure: "Структура",
        Item: "Прадмет",
        Block: "Блок",
      },
    },
    theme: {
      toDark: "Уключыць цёмную тэму",
      toLight: "Уключыць светлую тэму",
    },
    toasts: {
      copied: "Скапіявана ў буфер абмену",
      brokenLink: "Гэта старонка або файл пакуль недаступныя",
    },
    filters: {
      all: "Усе",
      empty: "Няма запісаў па абраным фільтры.",
      sections: {
        "Passive Mobs": "Пасіўныя",
        "Tamable Mobs": "Прыручальныя",
        "Neutral Mobs": "Нейтральныя",
        "Hostile Mobs": "Варожыя",
        "Utility Mobs": "Дапаможныя",
        Bosses: "Босы",
        "Special Items & Progression": "Асаблівыя",
        Culinary: "Кулінарыя",
      },
      rarities: {
        All: "Усе",
        Unique: "Унікальныя",
        Legendary: "Легендарныя",
        Mythical: "Міфічныя",
      },
    },
    notFound: {
      header: "Чанк не знойдзены",
      subtitle: "Вы зайшлі за мяжу свету",
      desc: "Старонка, якую вы шукаеце, не існуе, была перамешчана або яшчэ не адкрыта. Скарыстайцеся пошукам вышэй або вярніцеся ў знаёмы біём.",
      mainPage: "На галоўную",
    },
    structures: {
      "/structures/small_stable": "Малая стайня",
      "/structures/forest_apiary": "Лясная пасека",
      "/structures/bear_den": "Мядзведжая бярлога",
      "/structures/river_hut": "Рачная хаціна",
    },
    backToTop: "Уверх",
    copyCode: "Капіяваць",
    copied: "Скапіявана!",
    brokenLinkTitle: "Спасылка непрацоўная або старонка не існуе",
    languageLabel: "Мова",
  },

  "be-latn": {
    nav: {
      mobs: "Moby",
      biomes: "Bijomy",
      structures: "Struktury",
      items: "Pradmiety",
      blocks: "Błoki",
      menu: "Mieniu",
      hideDock: "Schavać panel",
      showDock: "Pakazać panel",
    },
    search: {
      placeholder: "Pošuk",
      nothingFound: "Ničoha nie znojdziena",
      categories: {
        Mob: "Mob",
        Boss: "Bos",
        Biome: "Bijom",
        Structure: "Struktura",
        Item: "Pradmiet",
        Block: "Błok",
      },
    },
    theme: {
      toDark: "Ukłučyć ciomnuju temu",
      toLight: "Ukłučyć śvietłuju temu",
    },
    toasts: {
      copied: "Skapijavana ŭ bufier abmienu",
      brokenLink: "Heta staronka abo fajł pakul niedastupnyja",
    },
    filters: {
      all: "Usie",
      empty: "Niama zapisaŭ pa abranym filtry.",
      sections: {
        "Passive Mobs": "Pasiŭnyja",
        "Tamable Mobs": "Pryručalnyja",
        "Neutral Mobs": "Niejtralnyja",
        "Hostile Mobs": "Varožyja",
        "Utility Mobs": "Dapamožnyja",
        Bosses: "Bosy",
        "Special Items & Progression": "Asablivyja",
        Culinary: "Kulinaryja",
      },
      rarities: {
        All: "Usie",
        Unique: "Unikalnyja",
        Legendary: "Lehiendarnyja",
        Mythical: "Mifičnyja",
      },
    },
    notFound: {
      header: "Čank nie znojdzieny",
      subtitle: "Vy zajšli za miažu śvietu",
      desc: "Staronka, jakuju vy šukajecie, nie isnuje, była pieramieščana abo jašče nie adkryta. Skarystajciesia pošukam vyšej abo viarniciesia ŭ znajomy bijom.",
      mainPage: "Na hałoŭnuju",
    },
    structures: {
      "/structures/small_stable": "Małaja stajnia",
      "/structures/forest_apiary": "Lasnaja pasieka",
      "/structures/bear_den": "Miadźviedžaja biarłoha",
      "/structures/river_hut": "Račnaja chacina",
    },
    backToTop: "Uvierch",
    copyCode: "Kapijavać",
    copied: "Skapijavana!",
    brokenLinkTitle: "Spasyłka niepracoŭnaja abo staronka nie isnuje",
    languageLabel: "Mova",
  },

  pl: {
    nav: {
      mobs: "Moby",
      biomes: "Biomy",
      structures: "Struktury",
      items: "Przedmioty",
      blocks: "Bloki",
      menu: "Menu",
      hideDock: "Ukryj pasek",
      showDock: "Pokaż pasek",
    },
    search: {
      placeholder: "Szukaj",
      nothingFound: "Nic nie znaleziono",
      categories: {
        Mob: "Mob",
        Boss: "Boss",
        Biome: "Biom",
        Structure: "Struktura",
        Item: "Przedmiot",
        Block: "Blok",
      },
    },
    theme: {
      toDark: "Przełącz na ciemny motyw",
      toLight: "Przełącz na jasny motyw",
    },
    toasts: {
      copied: "Skopiowano do schowka",
      brokenLink: "Ta strona lub plik nie są jeszcze dostępne",
    },
    filters: {
      all: "Wszystkie",
      empty: "Brak wpisów pasujących do wybranego filtra.",
      sections: {
        "Passive Mobs": "Pasywne",
        "Tamable Mobs": "Oswajalne",
        "Neutral Mobs": "Neutralne",
        "Hostile Mobs": "Wrogie",
        "Utility Mobs": "Użytkowe",
        Bosses: "Bossowie",
        "Special Items & Progression": "Specjalne",
        Culinary: "Kulinaria",
      },
      rarities: {
        All: "Wszystkie",
        Unique: "Unikalne",
        Legendary: "Legendarne",
        Mythical: "Mityczne",
      },
    },
    notFound: {
      header: "Nie znaleziono chunka",
      subtitle: "Znalazłeś się poza granicą świata",
      desc: "Strona, której szukasz, nie istnieje, została przeniesiona lub nie została jeszcze odkryta. Użyj paska wyszukiwania powyżej albo wróć do znanego biomu.",
      mainPage: "Strona główna",
    },
    structures: {
      "/structures/small_stable": "Mała stajnia",
      "/structures/forest_apiary": "Leśna pasieka",
      "/structures/bear_den": "Niedźwiedzia gawra",
      "/structures/river_hut": "Rzeczna chata",
    },
    backToTop: "Do góry",
    copyCode: "Kopiuj",
    copied: "Skopiowano!",
    brokenLinkTitle: "Link jest uszkodzony lub strona nie istnieje",
    languageLabel: "Język",
  },
};
