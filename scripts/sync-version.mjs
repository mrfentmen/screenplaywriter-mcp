// Keep server.json (MCP Registry metadata) in step with package.json.
// package.json is the single source of truth for the version.
import { readFile, writeFile } from "node:fs/promises"

const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"))
const serverUrl = new URL("../server.json", import.meta.url)
const server = JSON.parse(await readFile(serverUrl, "utf8"))

server.version = pkg.version
for (const pkgEntry of server.packages ?? []) {
  pkgEntry.version = pkg.version
}

await writeFile(serverUrl, `${JSON.stringify(server, null, 2)}\n`)
console.log(`server.json synced to ${pkg.version}`)
