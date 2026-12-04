// Gjør alle bildene i public/images mindre og lagrer dem i riktig format.
// Kjør med:  npm run optimize-images
//
// - Originalene kopieres først til ~/Documents/Portefolje-originaler (ingenting går tapt).
// - Bilder blir maks 2000 px på den lengste siden.
// - .webp-filer lagres som ekte WebP (med gjennomsiktighet hvis bildet har det).
// - .jpg/.jpeg-filer lagres som JPG med kvalitet 80.
// - .png-filer lagres som WebP ved siden av (bilde.png -> bilde.webp). Husk å endre stien i koden.
import { readdir, stat, mkdir, copyFile, rm, writeFile, access } from 'node:fs/promises'
import { join, extname, relative, dirname } from 'node:path'
import { homedir } from 'node:os'
import sharp from 'sharp'

const IMAGE_DIR = 'public/images'
const BACKUP_DIR = join(homedir(), 'Documents', 'Portefolje-originaler')
const MAX_SIZE = 2000
const QUALITY = 80

// Finn alle filer i en mappe og alle undermapper
async function findFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await findFiles(path)))
    else files.push(path)
  }
  return files
}

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`

let before = 0
let after = 0

for (const file of await findFiles(IMAGE_DIR)) {
  const ext = extname(file).toLowerCase()
  if (!['.webp', '.jpg', '.jpeg', '.png'].includes(ext)) continue

  const sizeBefore = (await stat(file)).size

  // Ta vare på originalen (bare første gang, så den ikke overskrives av en komprimert versjon)
  const backup = join(BACKUP_DIR, relative(IMAGE_DIR, file))
  const hasBackup = await access(backup).then(() => true, () => false)
  if (!hasBackup) {
    await mkdir(dirname(backup), { recursive: true })
    await copyFile(file, backup)
  }

  const image = sharp(file).rotate().resize(MAX_SIZE, MAX_SIZE, {
    fit: 'inside', // behold formen, bare gjør den mindre
    withoutEnlargement: true, // aldri gjør små bilder større
  })

  let output = file
  let buffer
  if (ext === '.png') {
    output = file.slice(0, -ext.length) + '.webp'
    buffer = await image.webp({ quality: QUALITY }).toBuffer()
  } else if (ext === '.webp') {
    buffer = await image.webp({ quality: QUALITY }).toBuffer()
  } else {
    buffer = await image.jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer()
  }

  // Lagre bare hvis den nye fila blir merkbart mindre (eller formatet er endret)
  if (buffer.length < sizeBefore * 0.9 || output !== file) {
    await writeFile(output, buffer)
    if (output !== file) await rm(file)
    before += sizeBefore
    after += buffer.length
    console.log(`${relative(IMAGE_DIR, output)}: ${kb(sizeBefore)} -> ${kb(buffer.length)}`)
  }
}

console.log(`\nFerdig! ${kb(before)} -> ${kb(after)}. Originalene ligger i ${BACKUP_DIR}`)