import {
  ChangeDetectionStrategy,
  Component,
  RouterOutlet,
  bootstrapApplication,
  provideBrowserGlobalErrorListeners,
  provideRouter,
  setClassMetadata,
  withHashLocation,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-O5XVOSIM.js";

// src/app/app.routes.ts
var routes = [
  { path: "", loadComponent: () => import("./chunk-BIA7L36Y.js").then((m) => m.XoGamePage) },
  { path: ":id", loadComponent: () => import("./chunk-BIA7L36Y.js").then((m) => m.XoGamePage) },
  { path: "**", redirectTo: "" }
];

// src/app/app.config.ts
var appConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes, withHashLocation())]
};

// src/app/app.ts
var App = class _App {
  static ɵfac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({ type: _App, selectors: [["app-root"]], decls: 1, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelement(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{
      selector: "app-root",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [RouterOutlet],
      template: "<router-outlet />"
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && ɵsetClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 10 });
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
