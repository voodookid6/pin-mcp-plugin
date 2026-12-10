# MCP Pin

MCP Pin is an OpenCode server plugin that keeps selected tools visible in the Code Mode catalog for `execute`. Pin frequently used tools by MCP server name or tool namespace. [OpenCode tool documentation](https://opencode.ai/docs/tools/#execute)

## Install from Git

Use OpenCode 2.4 or later in the 2.x series and configure the MCP servers you want to use. [OpenCode MCP configuration](https://opencode.ai/docs/mcp-servers/)

Add the entry below to `plugins` in your project's `opencode.json` or `opencode.jsonc`. Each key under `pinned` refers to an MCP server already configured under `mcp`. Replace the example server names and tool names with your own. OpenCode fetches the plugin and its dependencies when it loads the configuration. [OpenCode plugin configuration](https://opencode.ai/docs/plugins/)

```json
{
  "plugins": [
    {
      "package": "git+https://github.com/voodookid6/pin-mcp-plugin.git",
      "options": {
        "pinned": {
          "documentation-mcp": true,
          "issue-tracker-mcp": ["search_issues", "get_issue"]
        }
      }
    }
  ]
}
```

Append `#` and a branch, tag, or full commit hash to select a Git ref. Reload the OpenCode configuration or restart OpenCode to apply the change. [OpenCode Git targets and reload behavior](https://opencode.ai/docs/plugins/)

## Choose what to pin

- `"documentation-mcp": true` pins every eligible tool from the `documentation-mcp` server.
- `"issue-tracker-mcp": ["search_issues", "get_issue"]` pins those two tools from the `issue-tracker-mcp` server. Use the exact tool names reported by that server.
- Use `false`, an empty array, or omit a namespace to skip it. Omitting `pinned` adds no pins.

OpenCode converts characters outside `A–Z`, `a–z`, `0–9`, `-`, and `_` to underscores in MCP server namespaces. For example, use `team_docs` for a server named `team.docs`. [OpenCode MCP tool registration](https://github.com/anomalyco/opencode/blob/v2.4.0/packages/core/src/tool/mcp.ts)

Tools with Code Mode disabled are skipped. OpenCode's tool permissions still apply. [OpenCode MCP and tool permissions](https://opencode.ai/docs/tools/#extensions)

## License

[MIT License](LICENSE)
