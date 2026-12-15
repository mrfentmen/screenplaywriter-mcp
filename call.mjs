import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"

const [toolName, argsJson] = process.argv.slice(2)
const args = argsJson ? JSON.parse(argsJson) : {}

const transport = new StdioClientTransport({
  command: "node",
  args: [new URL("./dist/index.js", import.meta.url).pathname],
})
const client = new Client({ name: "cli", version: "1.0.0" })
await client.connect(transport)
const res = await client.callTool({ name: toolName, arguments: args })
for (const c of res.content) console.log(c.text)
await client.close()
