import type { Plugin } from "vite";
import { readFile } from "fs/promises";
import { optimize } from "svgo";
import { compile } from "svelte/compiler";

export function svelteSvgLoader(): Plugin {
  const svgRegex = /\.svg\?component$/;

  return {
    name: "svelte-svg-loader",
    enforce: "pre",
    load: async (id, options) => {
      if (!svgRegex.test(id)) {
        return;
      }

      const path = id.split("?")[0]!;

      let fileContent: string;
      try {
        fileContent = await readFile(path, "utf8");
      } catch (err) {
        console.error(`Error reading SVG file: ${err}`);
        return;
      }

      let { data } = optimize(fileContent, { path });
      data = data.replace(/<svg([^>]*)>/gi, "<svg$1 {...$$$$props}>");

      const isSSR = options?.ssr ?? false;
      const { js } = compile(data, { generate: isSSR ? "server" : "client" });

      return {
        code: js.code,
        map: null,
      };
    },
  };
}
