import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync
} from "node:fs"
import { createRequire } from "node:module"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const require = createRequire(import.meta.url)
const svgsDir = join(
  dirname(require.resolve("@gravity-ui/icons/package.json")),
  "svgs"
)
const outDir = join(root, "src", "icons")

const pascalCase = (name: string) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")

const files = readdirSync(svgsDir)
  .filter((file) => file.endsWith(".svg"))
  .sort()

rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir, { recursive: true })

const exports: string[] = []
const seen = new Set<string>()

for (const file of files) {
  const stem = file.slice(0, -4)
  const name = pascalCase(stem)
  if (!/^[A-Z][A-Za-z0-9]*$/.test(name))
    throw new Error(`Invalid component name "${name}" from ${file}`)
  if (seen.has(name))
    throw new Error(`Duplicate component name "${name}" from ${file}`)
  seen.add(name)

  const svg = readFileSync(join(svgsDir, file), "utf8").trim()
  const match = svg.match(/^<svg([^>]*)>(.*)<\/svg>$/s)
  if (!match) throw new Error(`Unexpected SVG shape in ${file}`)
  const [, attrs, inner] = match

  writeFileSync(
    join(outDir, `${stem}.tsx`),
    `import type { ComponentProps } from "solid-js"

export function ${name}(props: ComponentProps<"svg">) {
  return (
    <svg${attrs} {...props}>
      ${inner}
    </svg>
  )
}
`
  )
  exports.push(`export { ${name} } from "./${stem}"`)
}

writeFileSync(join(outDir, "index.tsx"), `${exports.join("\n")}\n`)

console.log(`Generated ${files.length} icons in ${outDir}`)
