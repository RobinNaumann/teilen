import { useServerCalls } from "donau/servercalls/client";
import { useServerChannels } from "donau/serverchannels/client";

import {
  Button,
  Column,
  ElbeApp,
  Icons,
  makeThemeContext,
  Page,
  renderElbe,
  Route,
} from "elbe-ui";
import { StrictMode, useState } from "react";
import {
  serverCallDefinitions,
  serverChannelDefinitions,
} from "./shared/calls.shared";
import { AppFooter } from "./view/app_footer";
import {
  SectionAbout,
  SectionElbe,
  SectionHero,
  SectionRestAPI,
  SectionServerCalls,
  SectionServerChannels,
} from "./view/example_sections";
import { L10n } from "./view/l10n";

export const { serverChannels } = useServerChannels({
  port: import.meta.env.VITE_API_PORT,
  shared: serverChannelDefinitions,
});

export const { makeServerCall } = useServerCalls(serverCallDefinitions, {
  port: import.meta.env.VITE_API_PORT,
});

const _themeContext = makeThemeContext({
  seed: { color: { accent: "#713c1c" } },
});
export const { useTheme, WithTheme } = _themeContext;

function App() {
  const [dark, setDark] = useState(false);
  const [highVis, setHighVis] = useState(false);

  return (
    <L10n>
      <ElbeApp
        title={dark ? "donauwelle 🌙" : "donauwelle ☀️"}
        key={dark ? "dark" : "light"}
        themeContext={_themeContext}
        footer={<AppFooter />}
        themeSelector={(c) => ({
          color: {
            ...c.color,
            selection: {
              ...c.color.selection,
              mode: dark ? "dark" : "light",
              contrast: highVis ? "highvis" : "normal",
            },
          },
        })}
        globalActions={[
          <Button.plain
            label="High Visibility"
            ariaLabel="toggle high visibility mode"
            icon={highVis ? Icons.Paintbrush : Icons.Contrast}
            onTap={() => setHighVis(!highVis)}
          />,
          <Button.plain
            label="Dark Mode"
            ariaLabel="toggle dark mode"
            icon={dark ? Icons.Sun : Icons.Moon}
            onTap={() => setDark(!dark)}
          />,
        ]}
      >
        <Route path="/">
          <_Home />
        </Route>
      </ElbeApp>
    </L10n>
  );
}

function _Home() {
  return (
    <Page title="donauwelle" narrow actions={[]}>
      <Column gap={3}>
        <div style={{ padding: "3rem 0" }}>
          <SectionHero />
        </div>
        <SectionAbout />
        <SectionElbe />
        <SectionRestAPI />
        <SectionServerCalls />
        <SectionServerChannels />
        <i>
          Have fun ☺️
          <br />
          yours, Robin
        </i>
      </Column>
    </Page>
  );
}

renderElbe(
  <StrictMode>
    <App />
  </StrictMode>,
);
