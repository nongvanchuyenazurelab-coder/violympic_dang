// Shared Isometric 3D SVG rendering helpers for Grade 2 Violympic Math

export function drawIsometricCube(cx, cy, size, colTop, colLeft, colRight) {
  const w = size * 0.866
  const h = size * 0.5

  const topPoints = `${cx},${cy - size} ${cx + w},${cy - h} ${cx},${cy} ${cx - w},${cy - h}`
  const leftPoints = `${cx - w},${cy - h} ${cx},${cy} ${cx},${cy + size} ${cx - w},${cy + h}`
  const rightPoints = `${cx},${cy} ${cx + w},${cy - h} ${cx + w},${cy + h} ${cx},${cy + size}`

  return (
    `<polygon points="${topPoints}" fill="${colTop}" stroke="#1e293b" stroke-width="1.2" stroke-linejoin="round" />` +
    `<polygon points="${leftPoints}" fill="${colLeft}" stroke="#1e293b" stroke-width="1.2" stroke-linejoin="round" />` +
    `<polygon points="${rightPoints}" fill="${colRight}" stroke="#1e293b" stroke-width="1.2" stroke-linejoin="round" />`
  )
}

export function renderTensAndUnitsSVG(tens, units, themeColor = 'blue') {
  const palettes = {
    blue: ['#93c5fd', '#3b82f6', '#1d4ed8'],
    orange: ['#fdba74', '#f97316', '#c2410c'],
    green: ['#86efac', '#22c55e', '#15803d'],
    purple: ['#d8b4fe', '#a855f7', '#7e22ce']
  }
  const pal = palettes[themeColor] || palettes.blue

  const cubeSize = 14
  const w = cubeSize * 0.866
  const svgParts = []
  const startX = 25
  const baseY = 165

  for (let t = 0; t < tens; t++) {
    const rodX = startX + t * (w * 2 + 12)
    for (let c = 0; c < 10; c++) {
      const cubeY = baseY - c * cubeSize
      svgParts.push(drawIsometricCube(rodX, cubeY, cubeSize, pal[0], pal[1], pal[2]))
    }
  }

  const unitStartX = startX + tens * (w * 2 + 12) + 10
  for (let u = 0; u < units; u++) {
    const col = u % 2
    const row = Math.floor(u / 2)
    const ux = unitStartX + col * (w * 2 + 8)
    const uy = baseY - row * (cubeSize + 6)
    svgParts.push(drawIsometricCube(ux, uy, cubeSize, pal[0], pal[1], pal[2]))
  }

  const totalWidth = Math.max(160, unitStartX + 2 * (w * 2 + 8) + 20)
  return `<svg viewBox="0 0 ${totalWidth} 190" class="w-full max-w-[180px] h-36 mx-auto">${svgParts.join('')}</svg>`
}

export function render3DCubeOptionSVG(topIcon, leftIcon, rightIcon) {
  const s = 34
  const cx = 55
  const cy = 60
  return (
    `<svg viewBox="0 0 110 110" class="w-24 h-24 mx-auto">` +
    drawIsometricCube(cx, cy, s, '#fffbeb', '#fef3c7', '#fde68a') +
    `<text x="${cx}" y="${cy - 12}" font-size="16" text-anchor="middle">${topIcon}</text>` +
    `<text x="${cx - 14}" y="${cy + 18}" font-size="16" text-anchor="middle">${leftIcon}</text>` +
    `<text x="${cx + 14}" y="${cy + 18}" font-size="16" text-anchor="middle">${rightIcon}</text>` +
    `</svg>`
  )
}

export function renderCubes3DHiddenSVG(columns = []) {
  const size = 26
  const centerX = 200
  const centerY = 135
  const cos30 = Math.cos(Math.PI / 6)
  const sin30 = Math.sin(Math.PI / 6)

  const allCubes = []
  columns.forEach(col => {
    for (let z = 0; z < col.h; z++) {
      allCubes.push({ x: col.x, y: col.y, z })
    }
  })

  allCubes.sort((a, b) => {
    if (a.x + a.y !== b.x + b.y) return a.x + a.y - (b.x + b.y)
    if (a.x !== b.x) return a.x - b.x
    return a.z - b.z
  })

  const svgCubes = allCubes
    .map(c => {
      const screenX = centerX + (c.x - c.y) * size * cos30
      const screenY = centerY + (c.x + c.y) * size * sin30 - c.z * size
      return drawIsometricCube(screenX, screenY, size, '#93c5fd', '#3b82f6', '#1d4ed8')
    })
    .join('')

  return `<svg viewBox="0 0 400 240" class="max-w-full h-44 sm:h-52 mx-auto">${svgCubes}</svg>`
}
