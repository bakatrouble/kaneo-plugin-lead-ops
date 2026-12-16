import { defineWeb } from "@kaneo/plugin-sdk/web";
import { translations } from "./web/translations.js";
import { LeadOpsView } from "./web/lead-ops-view.js";
import "./web.css";

export default defineWeb({
  projectViews: [
    {
      id: "lead-ops",
      title: "view.title",
      component: LeadOpsView,
    },
  ],
  translations,
});
