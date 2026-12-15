import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"
import { readFile } from "node:fs/promises"

const file = process.argv[2]
const content = await readFile(file, "utf-8")

const transport = new StdioClientTransport({
  command: "node",
  args: [new URL("./dist/index.js", import.meta.url).pathname],
})
const client = new Client({ name: "cli", version: "1.0.0" })
await client.connect(transport)

const parse = await client.callTool({
  name: "parse_screenplay",
  arguments: { content, name: "film" },
})
const parsedText = parse.content.map((c) => c.text).join("\n")
const firstLines = parsedText.split("\n").slice(0, 5).join("\n")
console.log(firstLines)
console.log("----")

for (const tool of ["runtime_estimate", "character_report", "scene_breakdown"]) {
  const res = await client.callTool({ name: tool, arguments: { screenplay_id: "film" } })
  console.log(`== ${tool} ==`)
  console.log(res.content.map((c) => c.text).join("\n"))
  console.log("")
}

await client.close()
