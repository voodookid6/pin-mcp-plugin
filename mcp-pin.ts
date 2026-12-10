import { Plugin } from "@opencode/plugin";

export default Plugin.define({
  id: "mcp-pin",

  async setup(ctx) {
    const pinned = (ctx.options.pinned ?? {}) as Record<
      string,
      boolean | string[]
    >;

    await ctx.tool.transform((editor) => {
      for (const tool of editor.list()) {
        if (tool.options?.codemode === false) {
          continue;
        }

        const namespace = tool.options?.namespace ?? "";
        const selection = pinned[namespace];
        const shouldPin =
          selection === true ||
          (Array.isArray(selection) && selection.includes(tool.name));

        if (!shouldPin) {
          continue;
        }

        editor.update(tool.id, (draft) => {
          const { options } = draft;
          const codeMode = options?.codemode;

          draft.options = {
            ...options,
            codemode: {
              ...(typeof codeMode === "object" ? codeMode : {}),
              pinned: true,
              // Copy both schemas to preserve their comments in the Code Mode signature.
              input: draft.input,
              output: draft.output,
            },
          };
        });
      }
    });
  },
});
