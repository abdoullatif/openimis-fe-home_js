import HomePage from "./pages/HomePage";
import HomePageContainer from "./components/HomePageContainer";
import messages_en from "./translations/en.json";
import messages_fr from "./translations/fr.json";

const DEFAULT_CONFIG = {
  "translations": [
    { key: "en", messages: messages_en },
    { key: "fr", messages: messages_fr }
  ],
  "core.Router": [{ path: "home", component: HomePage }],
  "home.HomePage.Container": HomePageContainer,
  "home.HomePage.Blocks": [],
};

export const HomeModule = (cfg) => {
  return { ...DEFAULT_CONFIG, ...((cfg && cfg["fe-home"]) || {}) };
};
