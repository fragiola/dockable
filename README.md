<div align="center" id="top">
  <img src=".github/assets/cover.png" width="900" alt="Dockable" />

  <a href="https://fragiola.com/dockable/examples">Demo</a> &#xa0; | &#xa0; <a href="https://fragiola.com/dockable/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0; <a href="https://www.npmjs.com/package/@fragiola/dockable">npm</a>
</div>

<div align="center">
  <h1>Dockable</h1>
  <h3>Dockable panels for React, Vue and Angular: all the behaviour, none of the CSS.</h3>
</div>

<p align="center">
  <a href="https://github.com/fragiola/dockable/fork" target="_blank">
    <img src="https://img.shields.io/github/forks/fragiola/dockable?" alt="Badge showing the total of project forks"/>
  </a>

  <a href="https://github.com/fragiola/dockable/stargazers" target="_blank">
    <img src="https://img.shields.io/github/stars/fragiola/dockable?" alt="Badge showing the total of project stars"/>
  </a>

  <a href="https://github.com/fragiola/dockable/commits/main" target="_blank">
    <img src="https://img.shields.io/github/commit-activity/m/fragiola/dockable?" alt="Badge showing average commit frequency per month"/>
  </a>

  <a href="https://github.com/fragiola/dockable/commits/main" target="_blank">
    <img src="https://img.shields.io/github/last-commit/fragiola/dockable?" alt="Badge showing when the last commit was made"/>
  </a>

  <a href="https://github.com/fragiola/dockable/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/fragiola/dockable?" alt="Badge showing the total of project issues"/>
  </a>

  <a href="https://github.com/fragiola/dockable/pulls" target="_blank">
    <img src="https://img.shields.io/github/issues-pr/fragiola/dockable?" alt="Badge showing the total of project pull-requests"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/dockable" target="_blank">
    <img src="https://img.shields.io/npm/v/@fragiola/dockable?color=cb3837" alt="Badge showing the published package version"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/dockable" target="_blank">
    <img src="https://img.shields.io/npm/dm/@fragiola/dockable?color=cb3837" alt="Badge showing the package downloads per month"/>
  </a>
</p>

<p align="center">
  <a href="#dart-about">About</a> &#xa0; | &#xa0;
  <a href="#sparkles-features">Features</a> &#xa0; | &#xa0;
  <a href="#package-packages">Packages</a> &#xa0; | &#xa0;
  <a href="#inbox_tray-installation">Installation</a> &#xa0; | &#xa0;
  <a href="#wrench-usage">Usage</a> &#xa0; | &#xa0;
  <a href="https://fragiola.com/dockable/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0;
  <a href="#hammer_and_wrench-development">Development</a> &#xa0; | &#xa0;
  <a href="#memo-license">License</a>
</p>

## :dart: About ##

IDE-like workbenches, trading desks and dashboards all need the same thing: panels that users can resize, drag between tabsets, dock to the edges and pop out into their own windows. **Most layout managers ship that behaviour glued to their own markup and CSS, and fighting their styles costs more than the layout itself.** 😩

**Dockable is a headless layout manager for dockable panels: tabs, tabsets, splitters, borders and popout windows.** It ships the behaviour, the accessibility and composable primitives for React, Vue and Angular, and no CSS, icons or text. The state is exposed as `data-*` attributes and ARIA, so Tailwind, plain CSS, CSS modules or CSS-in-JS all work. You bring the styling. 🎨

**Every change is a named command with a JSON Schema** (`model.run("tab.close", { tabId: tab })`), run through your middleware, and each tab's data is typed by your own registry (`createModel<Types>`). The same commands drive the layout from code, from a test or from an AI assistant. 🤖

&#xa0;

https://github.com/user-attachments/assets/6945e3f6-8801-484c-b51d-ba10ebdd5648

## :sparkles: Features ##

- :card_index_dividers: **Tabs, tabsets and splitters**: rows and columns nested as deep as you need, resized by pointer or keyboard.

- :point_up_2: **Drag and drop everywhere**: between tabsets, to the edges, between popout windows and between independent layouts.

- :inbox_tray: **External drags**: widgets from a sidebar or files from the OS dropped in as new tabs.

- :left_right_arrow: **Borders**: side bars of tabs that open panels beside or over the layout, with auto-hide.

- :window: **Popouts and maximize**: tabs move into native browser windows with live content, and any tabset can fill the layout.

- :arrow_heading_down: **Tab overflow**: the tabs that do not fit go to a menu of yours, or the strip wraps and scrolls.

- :wheelchair: **Accessible**: the APG tabs pattern, keyboard splitters with ARIA values, focus management and right-to-left layouts.

- :jigsaw: **A typed JSON model**: load it, save it, and veto or rewrite every command with middleware.

- :art: **Headless primitives**: `Root`, `Row`, `TabSet`, `Tab`, `Panel`, `Splitter`, ... render only what you give them, with `render` instead of `asChild`.

- :feather: **Light core**: framework-agnostic, with zero runtime dependencies.

## :package: Packages ##

| Package | Description | Version |
| --- | --- | --- |
| [`@fragiola/dockable`](packages/core) | Framework-agnostic core: typed model and command bus, layout engine, drag and drop, popouts. | <img src="https://img.shields.io/npm/v/@fragiola/dockable?color=cb3837" alt="@fragiola/dockable version"/> |
| [`@fragiola/dockable-react`](packages/react) | Composable React 19 primitives over the core, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/dockable-react?color=cb3837" alt="@fragiola/dockable-react version"/> |
| [`@fragiola/dockable-vue`](packages/vue) | Composable Vue 3.5 primitives over the core, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/dockable-vue?color=cb3837" alt="@fragiola/dockable-vue version"/> |
| [`@fragiola/dockable-angular`](packages/angular) | Standalone Angular 22 directives on signals, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/dockable-angular?color=cb3837" alt="@fragiola/dockable-angular version"/> |

## :inbox_tray: Installation ##

An app installs one package, the one for its framework: it brings the whole core with it.

```bash
# React
$ pnpm add @fragiola/dockable-react

# Vue
$ pnpm add @fragiola/dockable-vue

# Angular
$ pnpm add @fragiola/dockable-angular
```

Code that renders nothing (a server handling layout JSON, a script, a test) can use the core alone: `pnpm add @fragiola/dockable`.

* Peer dependencies: `react` and `react-dom` ^19, `vue` ^3.5, or `@angular/core` ^22 (zoneless, on TypeScript `>=6.0 <6.1`);
* Every package is ESM only;
* A layout renders on the client only: the engine measures the DOM. In Next.js, Nuxt or Angular SSR, mount it client-side ([Server rendering](https://fragiola.com/dockable/docs/getting-started/installation)).

Dockable is `0.x`: until `1.0`, the API may break between minor versions, and the changelog says what changed and how to update.

## :wrench: Usage ##

A layout is JSON, typed by your registry. Create the model once, then render it: you own the recursion and every class name.

```tsx
import {
  createModel,
  Dockable,
  type LayoutJson,
  type RowNode,
  type TabsetNode,
} from "@fragiola/dockable-react";
import { useState } from "react";

// What the layout holds: each tab component and the type of its data.
type Types = { tabs: { card: undefined } };

// Rows split space, tabsets hold tabs. Weights are relative sizes.
const json: LayoutJson<Types> = {
  version: 1,
  root: {
    type: "row",
    children: [
      {
        type: "tabset",
        weight: 60,
        children: [
          { component: "card", label: "Welcome" },
          { component: "card", label: "Notes" },
        ],
      },
      { type: "tabset", weight: 40, children: [{ component: "card", label: "Inspector" }] },
    ],
  },
};

export function Layout() {
  const [model] = useState(() => createModel<Types>(json));

  return (
    <Dockable.Root model={model} className="root">
      <Dockable.Row<Types> renderSplitter={(props) => <Dockable.Splitter {...props} aria-label="Resize" />}>
        {renderNode}
      </Dockable.Row>

      {/* Every tab's content, positioned by the engine over its tabset. */}
      <Dockable.Panels<Types>>
        {(tab) => <Dockable.Panel node={tab}>{tab.label}</Dockable.Panel>}
      </Dockable.Panels>

      <Dockable.DropIndicator className="drop-indicator" />
    </Dockable.Root>
  );
}

function renderNode(node: TabsetNode<Types> | RowNode<Types>) {
  if (node.type === "row") {
    return (
      <Dockable.Row node={node} renderSplitter={(props) => <Dockable.Splitter {...props} aria-label="Resize" />}>
        {renderNode}
      </Dockable.Row>
    );
  }

  return (
    <Dockable.TabSet node={node} className="tabset">
      <Dockable.TabList<Types> aria-label="Tabs">
        {(tab) => <Dockable.Tab node={tab}>{tab.label}</Dockable.Tab>}
      </Dockable.TabList>
      <Dockable.TabSetContent />
    </Dockable.TabSet>
  );
}
```

The same layout in Vue and Angular, the styling guides and the full API are in the [documentation](https://fragiola.com/dockable/docs/getting-started/introduction). Every example runs live on [fragiola.com](https://fragiola.com/dockable/examples).

## :hammer_and_wrench: Development ##

Requires [Node](https://nodejs.org) 24 or newer and [pnpm](https://pnpm.io) 11.

```bash
# Clone this project
$ git clone https://github.com/fragiola/dockable

# Access
$ cd dockable

# Install dependencies
$ pnpm install

# Playground on http://localhost:5173: every example live
$ pnpm dev

# Lint + format, and the generated command reference is up to date
$ pnpm check
$ pnpm typecheck

# Unit and component tests
$ pnpm test

# Build every package
$ pnpm build

# The packed packages: publint, attw and a smoke app
$ pnpm check:package

# End-to-end tests (Playwright)
$ pnpm e2e
```

Contributors and agents: read [AGENTS.md](AGENTS.md) first.

## :memo: License ##

This project is licensed under the MIT License. For more details, please refer to the [LICENSE](LICENSE) file.

Dockable is derived from [FlexLayout](https://github.com/caplin/FlexLayout) by Caplin Systems Ltd (MIT); its notice is in the same [LICENSE](LICENSE) file.


Made with :heart: by <a href="https://github.com/fragiola" target="_blank">Fragiola</a>

&#xa0;

<a href="#top">Back to top</a>
