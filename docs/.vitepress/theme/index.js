import { h } from "vue";
import DefaultTheme from "vitepress/theme";
import LangToggle from "./components/LangToggle.vue";
import LangToggleScreen from "./components/LangToggleScreen.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      "nav-bar-content-before": () => h(LangToggle),
      "nav-screen-content-before": () => h(LangToggleScreen),
    });
  },
};
