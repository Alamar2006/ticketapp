/** @type {import("prettier").Config} */
export default {
    trailingComma: "none", //не будет запятых
    tabWidth: 4,
    useTabs: true, //табы вместо пробелов
    semi: false, //точка с запятой в конце слов
    singleQuote: true, // одинарыне ковычки
    jsxSingleQuote: true, // одинакрыне ковычки и в jsx
    arrowParens: "aboid", //не добавлять скобки в единственном аргументе 
    // настройки сортивроки импортов
    importOrderSeparation: true,  // не добавлять пустую строку
    importOrderSortSpecifiers: true, // сортируем часть внутри одного импорта
    importOrderCaseInsensitive: true, // игнорируем регистры
    importOrderParserPlugins: [
        'classProperties',
        'decorators-legacy',
        'typescript'
    ],
    importOrder: ["<THIRD_PARTY_MODULES>", "^@/(.*)$", "^../(.*)", "^./(.*)"], // порядок импорта - сначала сторонние, потом alliers, потмо из родительских
    plugins: ["@trivago/prettier-plugin-sort-imports"] // сортировка через плагин
}