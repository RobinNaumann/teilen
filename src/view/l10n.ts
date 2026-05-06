import { makeL10n } from "elbe-ui";

// the browsers language
export const { useL10n, L10n } = makeL10n(
  { en_US: { tagline: "easily write web apps with server logic." } },
  { de_DE: { tagline: "Schreibe Web-Apps mit Server-Logik." } },
);
