import { nextTick } from "vue";
import { createI18n } from "vue-i18n";

// import { getUrlQueries } from '@/common/utils'
// export type Locale = "zh" | "en" | "kr" | "jp";
export type Locale = "zh" | "en";
const messages = {};

// const { lang } = getUrlQueries()

// const language = lang || localStorage.getItem('locale') || navigator.language
const language = localStorage.getItem("locale") || "en";
// const langArr: Locale[] = ["zh", "en", "kr", "jp"];
const langArr: Locale[] = ["zh", "en"];
const locale: Locale = langArr.find((_) => language.includes(_)) || "en";

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  fallbackLocale: "en",
  locale,
  messages,
});

export async function loadLanguageAsync(lang: Locale) {
  const target = await import(`./${lang}/index.ts`);
  i18n.global.setLocaleMessage(lang, target.default);
  return nextTick();
}

loadLanguageAsync("en");
loadLanguageAsync(locale);

export default i18n;
