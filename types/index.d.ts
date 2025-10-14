declare module "svelte-svg-loader" {
  import type { Plugin } from "vite";
  export function svelteSvgLoader(): Plugin;
}

declare module "*.svg?component" {
  import { SvelteComponent } from "svelte";
  import type { SVGAttributes } from "svelte/elements";
  const Component: typeof SvelteComponent<SVGAttributes<SVGSVGElement>>;
  export default Component;
}
