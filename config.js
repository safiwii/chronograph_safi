// ВСЁ, ЧТО МЕНЯЕТСЯ, ЛЕЖИТ ЗДЕСЬ. В остальных файлах ничего менять не нужно.
// Файлы (фото, аудио, видео) кладёшь в папки photos, audio, video рядом с who.html
// и просто пишешь путь. Пустая строка "" значит «нет файла».
window.CONFIG = {

  // Команды: название и цвет
  teams: [
    { name: "Хронисты",   color: "#e0513f" },
    { name: "Летописцы",  color: "#3aa7a3" },
    { name: "Следопыты",  color: "#e8b73a" }
  ],
  startScores: [0, 0, 0],

  // Игра «Кто я?»
  who: {
    timerSeconds: 30,          // время на ответ
    showSubtitles: false,      // true: текст подсказок виден всегда
    basePoints: [3, 2, 1],     // очки, если ответили после 1-й, 2-й, 3-й подсказки
    levels: [                  // уровни: во сколько раз умножаются очки и сколько отнимается за ошибку
      { name: "Массовка",     mult: 1, penalty: 0 },
      { name: "Второй план",  mult: 2, penalty: 1 },
      { name: "Главная роль", mult: 3, penalty: 2 }
    ],

    // Все лица. Часть из них верные ответы, остальные лишь неверные варианты.
    // photo: путь к фото, например "photos/yaroslav.jpg". Пусто: силуэт.
    people: [
      { id: "yaroslav", name: "Ярослав Мудрый", era: "XI век",    photo: "" },
      { id: "chingiz",  name: "Чингисхан",      era: "XIII век",  photo: "" },
      { id: "timur",    name: "Тимур",          era: "XIV век",   photo: "" },
      { id: "peter",    name: "Пётр I",         era: "XVIII век", photo: "" },
      { id: "gagarin",  name: "Юрий Гагарин",   era: "XX век",    photo: "" },
      { id: "ivan",     name: "Иван Грозный",   era: "XVI век",   photo: "" },
      { id: "ulugbek",  name: "Улугбек",        era: "XV век",    photo: "" },
      { id: "catherine",name: "Екатерина II",   era: "XVIII век", photo: "" },
      { id: "napoleon", name: "Наполеон",       era: "XIX век",   photo: "" }
    ],

    // Раунды по порядку. person: кого загадали. clues: три подсказки от сложной к лёгкой.
    // audio: твоя запись. video: ролик, который покажется после правильного ответа (можно пусто).
    rounds: [
      { person: "yaroslav", video: "", clues: [
        { text: "Моя дочь стала королевой Франции.",                    audio: "audio/who-1-1.mp3" },
        { text: "Я издал первый свод законов своей страны.",            audio: "audio/who-1-2.mp3" },
        { text: "Меня называют Мудрым, а моя столица — Киев.",          audio: "audio/who-1-3.mp3" } ] },
      { person: "chingiz", video: "", clues: [
        { text: "Моё настоящее имя Темуджин.",                          audio: "audio/who-2-1.mp3" },
        { text: "В 1206 году меня провозгласили великим ханом.",        audio: "audio/who-2-2.mp3" },
        { text: "Я объединил монгольские племена и создал огромную империю.", audio: "audio/who-2-3.mp3" } ] },
      { person: "timur", video: "", clues: [
        { text: "В 1402 году я победил османского султана при Анкаре.", audio: "audio/who-3-1.mp3" },
        { text: "Меня называли «Железным хромцом».",                    audio: "audio/who-3-2.mp3" },
        { text: "Моя столица Самарканд, а гробница Гур-Эмир.",          audio: "audio/who-3-3.mp3" } ] },
      { person: "peter", video: "", clues: [
        { text: "Я учился корабельному делу в Голландии и работал плотником.", audio: "audio/who-4-1.mp3" },
        { text: "В 1703 году я основал город на Неве.",                 audio: "audio/who-4-2.mp3" },
        { text: "Я основал Санкт-Петербург и стал первым императором России.", audio: "audio/who-4-3.mp3" } ] },
      { person: "gagarin", video: "", clues: [
        { text: "В полёте мой позывной был «Кедр».",                    audio: "audio/who-5-1.mp3" },
        { text: "Мой полёт длился 108 минут.",                          audio: "audio/who-5-2.mp3" },
        { text: "12 апреля 1961 года я первым полетел в космос.",       audio: "audio/who-5-3.mp3" } ] }
    ]
  }
};
