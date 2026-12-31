// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { munimDark, munimLight } from "./src/code-themes.mjs";

// Append a "View on GitHub" link to every tool's sidebar group, so each page
// links to that tool's repo (the global nav icon only points at the profile).
// The group label is usually the repo name; REPO_OVERRIDES handles the few that
// differ (codescope's repo is published as codescope-mcp).
// Groups start collapsed; Starlight always opens the one holding the current page.
const REPO_OVERRIDES = { codescope: "codescope-mcp", Nova: "nova" };
function withRepoLinks(groups) {
  return groups.map((group) =>
    "items" in group
      ? {
          ...group,
          collapsed: true,
          items: [
            ...group.items,
            {
              label: "View on GitHub",
              link: `https://github.com/abdulmunimjemal/${REPO_OVERRIDES[group.label] ?? group.label}`,
              attrs: { target: "_blank", rel: "noopener" },
            },
          ],
        }
      : group,
  );
}

// https://astro.build/config
export default defineConfig({
  site: "https://oss.munim.io",
  integrations: [
    starlight({
      title: "Abdulmunim Jundurahman · Open source",
      description:
        "Small open-source tools for people building with AI, with install guides and reference docs. By Abdulmunim Jundurahman.",
      favicon: "/favicon.svg",
      head: [
        { tag: "meta", attrs: { name: "author", content: "Abdulmunim Jundurahman" } },
        { tag: "meta", attrs: { name: "theme-color", content: "#FBFAF8" } },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/abdulmunimjemal",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/abdulmunimjemal/oss-munim/edit/main/",
      },
      components: {
        Header: "./src/components/Header.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
        MobileMenuFooter: "./src/components/MobileMenuFooter.astro",
        Footer: "./src/components/Footer.astro",
      },
      customCss: [
        "@fontsource-variable/instrument-sans/wdth.css",
        "@fontsource-variable/jetbrains-mono",
        "./src/styles/tokens.css",
        "./src/styles/theme.css",
      ],
      lastUpdated: true,
      expressiveCode: {
        // Colours from the www.munim.io blog. One plain frame for every block:
        // no window chrome, just the code and a copy button.
        themes: [munimDark, munimLight],
        useStarlightDarkModeSwitch: true,
        defaultProps: { frame: "code" },
        styleOverrides: {
          borderRadius: "12px",
          borderColor: "var(--line)",
          borderWidth: "1px",
          codeBackground: "var(--code-bg)",
          codeFontFamily: "var(--mono)",
          codeFontSize: "13.5px",
          codeLineHeight: "1.7",
          codePaddingBlock: "16px",
          codePaddingInline: "20px",
          codeSelectionBackground: "var(--select)",
          uiFontFamily: "var(--sans)",
          scrollbarThumbColor: "var(--line-strong)",
          scrollbarThumbHoverColor: "var(--fg-3)",
          frames: {
            frameBoxShadowCssValue: "none",
            editorBackground: "var(--code-bg)",
            terminalBackground: "var(--code-bg)",
            editorActiveTabBackground: "var(--code-bg)",
            editorTabBarBackground: "var(--code-bg)",
            editorTabBarBorderBottomColor: "var(--line)",
            editorActiveTabIndicatorTopColor: "transparent",
            editorActiveTabIndicatorBottomColor: "var(--fg)",
            editorActiveTabForeground: "var(--fg-2)",
            terminalTitlebarBackground: "var(--code-bg)",
            terminalTitlebarBorderBottomColor: "var(--line)",
            terminalTitlebarForeground: "var(--fg-2)",
            terminalTitlebarDotsOpacity: "0",
            inlineButtonForeground: "var(--fg-2)",
            inlineButtonBackground: "var(--fg)",
            inlineButtonBackgroundIdleOpacity: "0",
            inlineButtonBackgroundHoverOrFocusOpacity: "0.06",
            inlineButtonBackgroundActiveOpacity: "0.1",
            inlineButtonBorder: "var(--line-strong)",
            inlineButtonBorderOpacity: "1",
            tooltipSuccessBackground: "var(--fg)",
            tooltipSuccessForeground: "var(--bg)",
          },
          textMarkers: {
            markBackground: "var(--flash)",
            markBorderColor: "var(--line-strong)",
          },
        },
      },
      sidebar: withRepoLinks([
        {
          label: "Nova",
          items: [
            { label: "Overview", link: "/nova/" },
            { label: "Install and quick start", link: "/nova/quick-start/" },
            { label: "What Nova can do", link: "/nova/what-it-can-do/" },
            { label: "Privacy and licence", link: "/nova/privacy-and-licence/" },
            {
              label: "Full Nova docs",
              link: "https://abdulmunimjemal.github.io/nova/",
              attrs: { target: "_blank", rel: "noopener" },
            },
          ],
        },
        {
          label: "codescope",
          items: [
            { label: "Introduction", link: "/codescope/" },
            { label: "Quick start", link: "/codescope/quick-start/" },
            { label: "With your agent", link: "/codescope/mcp-tools/" },
            { label: "Commands", link: "/codescope/cli/" },
            { label: "CI and JSON", link: "/codescope/api/" },
            { label: "Languages", link: "/codescope/languages/" },
            { label: "How it works", link: "/codescope/how-it-works/" },
            { label: "How right is it?", link: "/codescope/benchmarks/" },
            { label: "Coming from 0.5", link: "/codescope/upgrading/" },
          ],
        },
        {
          label: "judgekit",
          link: "https://github.com/abdulmunimjemal/judgekit",
          attrs: { target: "_blank", rel: "noopener" },
        },
        {
          label: "toolsift",
          items: [
            { label: "Introduction", link: "/toolsift/" },
            { label: "Quick start", link: "/toolsift/quick-start/" },
            { label: "MCP tools", link: "/toolsift/mcp-tools/" },
            { label: "CLI", link: "/toolsift/cli/" },
            { label: "Retrievers", link: "/toolsift/retrievers/" },
            { label: "How it works", link: "/toolsift/how-it-works/" },
            { label: "Benchmarks", link: "/toolsift/benchmarks/" },
            { label: "Programmatic API", link: "/toolsift/api/" },
          ],
        },
        {
          label: "oidcdoctor",
          items: [
            { label: "Introduction", link: "/oidcdoctor/" },
            { label: "Quick start", link: "/oidcdoctor/quick-start/" },
            { label: "Commands", link: "/oidcdoctor/commands/" },
            { label: "Failure classes", link: "/oidcdoctor/failure-classes/" },
            { label: "How it works", link: "/oidcdoctor/how-it-works/" },
            { label: "Frameworks", link: "/oidcdoctor/frameworks/" },
            { label: "Programmatic API", link: "/oidcdoctor/api/" },
          ],
        },
        {
          label: "promptsize",
          items: [
            { label: "Introduction", link: "/promptsize/" },
            { label: "Quick start", link: "/promptsize/quick-start/" },
            { label: "Why promptsize", link: "/promptsize/why/" },
            { label: "CLI", link: "/promptsize/cli/" },
            { label: "Configuration", link: "/promptsize/configuration/" },
            { label: "GitHub Action", link: "/promptsize/github-action/" },
            { label: "Programmatic API", link: "/promptsize/api/" },
          ],
        },
        {
          label: "passmuster",
          items: [
            { label: "Introduction", link: "/passmuster/" },
            { label: "Quick start", link: "/passmuster/quick-start/" },
            { label: "Checks", link: "/passmuster/checks/" },
            { label: "Retry with feedback", link: "/passmuster/retry-feedback/" },
            { label: "API", link: "/passmuster/api/" },
          ],
        },
        {
          label: "tokcost",
          items: [
            { label: "Introduction", link: "/tokcost/" },
            { label: "Quick start", link: "/tokcost/quick-start/" },
            { label: "CLI", link: "/tokcost/cli/" },
            { label: "Models & pricing", link: "/tokcost/models/" },
            { label: "Library API", link: "/tokcost/api/" },
          ],
        },
        {
          label: "heyllm",
          items: [
            { label: "Introduction", link: "/heyllm/" },
            { label: "Quick start", link: "/heyllm/quick-start/" },
            { label: "CLI", link: "/heyllm/cli/" },
            { label: "Configuration", link: "/heyllm/configuration/" },
            { label: "Recipes", link: "/heyllm/recipes/" },
          ],
        },
        {
          label: "envvet",
          items: [
            { label: "Introduction", link: "/envvet/" },
            { label: "Quick start", link: "/envvet/quick-start/" },
            { label: "CLI", link: "/envvet/cli/" },
            { label: "CI", link: "/envvet/ci/" },
            { label: "API", link: "/envvet/api/" },
          ],
        },
        {
          label: "gitbroom",
          items: [
            { label: "Introduction", link: "/gitbroom/" },
            { label: "Quick start", link: "/gitbroom/quick-start/" },
            { label: "How it works", link: "/gitbroom/how-it-works/" },
            { label: "CLI", link: "/gitbroom/cli/" },
          ],
        },
        {
          label: "agentvu",
          items: [
            { label: "Introduction", link: "/agentvu/" },
            { label: "Quick start", link: "/agentvu/quick-start/" },
            { label: "Recording", link: "/agentvu/recording/" },
            { label: "CLI", link: "/agentvu/cli/" },
            { label: "API", link: "/agentvu/api/" },
          ],
        },
        {
          label: "readmecast",
          items: [
            { label: "Introduction", link: "/readmecast/" },
            { label: "Quick start", link: "/readmecast/quick-start/" },
            { label: "Markdown format", link: "/readmecast/markdown-format/" },
            { label: "CLI", link: "/readmecast/cli/" },
            { label: "Programmatic API", link: "/readmecast/api/" },
          ],
        },
        {
          label: "shiptag",
          items: [
            { label: "Introduction", link: "/shiptag/" },
            { label: "Quick start", link: "/shiptag/quick-start/" },
            { label: "CLI", link: "/shiptag/cli/" },
            { label: "Customization", link: "/shiptag/customization/" },
            { label: "Programmatic API", link: "/shiptag/api/" },
          ],
        },
      ]),
    }),
  ],
});
