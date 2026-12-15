import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"
import { readFile } from "node:fs/promises"

const src = process.argv[2]
const outDir = process.argv[3]
const filename = process.argv[4]
const content = await readFile(src, "utf-8")

const transport = new StdioClientTransport({
  command: "node",
  args: [new URL("./dist/index.js", import.meta.url).pathname],
})
const client = new Client({ name: "cli", version: "1.0.0" })
await client.connect(transport)

const res = await client.callTool({
  name: "write_screenplay",
  arguments: { filename, content, output_dir: outDir },
})
console.log(res.content.map((c) => c.text).join("\n"))
await client.close()
