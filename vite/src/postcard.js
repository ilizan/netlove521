import photoUrl from './assets/background.jpg'
import grainUrl from './assets/grain.png'
import { elapsedAt, formatDate, since } from './time'

export const letter = [
  '给你，',
  '以前，这一页上写着：',
  '「一个人，一座城，一世心疼。',
  '　一个人，一支伞，一世等待。」',
  '',
  '后来，还是那一把伞。',
  '只是每次撑开的时候，',
  '都会往你那边偏一点。',
]

const ink = '#49342a'
const red = '#a34734'
const hand = 'WenKai, KaiTi, serif'

async function image(url) {
  const img = new Image()
  img.src = url
  await img.decode()
  return img
}

// 预览和下载使用同一份画布，避免手机截屏时截掉留白或落款。
function paper(canvas, grain) {
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#faf1df'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.save()
  ctx.globalAlpha = 0.13
  ctx.fillStyle = ctx.createPattern(grain, 'repeat')
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.restore()
  return ctx
}

function write(ctx, words, x, y, font, color = ink, align = 'left') {
  ctx.font = font
  ctx.fillStyle = color
  ctx.textAlign = align
  ctx.fillText(words, x, y)
}

function stroke(ctx, path, color, thickness) {
  ctx.lineWidth = thickness
  ctx.strokeStyle = color
  ctx.stroke(new Path2D(path))
}

function stamp(ctx, photo, date) {
  ctx.save()
  ctx.translate(852, 166)
  ctx.rotate(0.09)
  ctx.fillStyle = '#fffdf4'
  ctx.fillRect(-114, -125, 228, 250)
  ctx.strokeStyle = '#eee3d0'
  ctx.lineWidth = 12
  ctx.setLineDash([12, 8])
  ctx.strokeRect(-114, -125, 228, 250)
  ctx.setLineDash([])
  ctx.drawImage(photo, 742, 70, 780, 755, -96, -106, 192, 186)
  write(ctx, 'L O V E   5 2 1', 0, 110, '23px Display', red, 'center')
  ctx.restore()

  ctx.save()
  ctx.translate(686, 202)
  ctx.rotate(-0.22)
  ctx.globalAlpha = 0.8
  ctx.strokeStyle = red
  for (const r of [105, 94]) {
    ctx.lineWidth = r === 105 ? 4 : 1.5
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, 2 * Math.PI)
    ctx.stroke()
  }
  for (const y of [-26, 0, 26]) {
    const wave = new Path2D(`M-278 ${y}q23 -16 46 0t46 0t46 0t46 0`)
    ctx.lineWidth = 2
    ctx.stroke(wave)
  }
  stroke(ctx, 'M-84 -23H84M-84 23H84', red, 2)
  write(ctx, 'LOVE 521', 0, -45, '24px Display', red, 'center')
  write(ctx, date, 0, 10, '27px Georgia, serif', red, 'center')
  write(ctx, '♥', 0, 69, '36px serif', red, 'center')
  ctx.restore()
}

function umbrella(ctx) {
  ctx.save()
  ctx.translate(186, 1210)
  ctx.rotate(-0.27)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  stroke(ctx, 'M0 -100V81C-1 126 49 117 43 87', ink, 5)
  const canopy = 'M-110 0C-89 -116 87 -119 110 0Q85 -22 54 0Q31 -20 0 0Q-31 -21 -53 0Q-84 -23 -110 0Z'
  ctx.fillStyle = '#c5634c'
  ctx.fill(new Path2D(canopy))
  stroke(ctx, canopy + 'M-53 0Q-47 -66 0 -87Q45 -68 54 0', red, 4)
  stroke(ctx, 'M-103 -86l-13 19M-53 -123l-7 15M71 -118l-11 18M121 -66l-11 17', '#a49484', 4)
  ctx.restore()
}

function drawLetter(ctx, photo, date) {
  stamp(ctx, photo, date)
  write(ctx, 'Love 521', 94, 184, '104px Signature', red)
  for (let i = 0; i < letter.length; i++) {
    const y = 379 + i * 95
    stroke(ctx, `M86 ${y + 24}H994`, '#c8b79c', 1.5)
    write(ctx, letter[i], 99, y, (i === 0 ? '60px ' : '51px ') + hand, i === 0 ? red : ink)
  }
  umbrella(ctx)
  write(ctx, 'Lizan & Lixiangyu', 969, 1260, '93px Signature', ink, 'right')
  write(ctx, 'S I N C E    ' + since.split('').join(' '), 970, 1332, '24px Display', red, 'right')
}

function drawPortrait(ctx, photo, date, days) {
  const width = photo.naturalHeight * 988 / 1080
  ctx.drawImage(photo, (photo.naturalWidth - width) * 0.6, 0, width, photo.naturalHeight, 46, 46, 988, 1080)
  write(ctx, 'Lizan & Lixiangyu', 540, 1270, '126px Signature', ink, 'center')
  write(ctx, `${date}　·　我们已相恋 ${days} 天`, 540, 1374, '39px ' + hand, red, 'center')
}

export async function drawPostcard(back, front, now) {
  const [photo, grain] = await Promise.all([
    image(photoUrl), image(grainUrl),
    document.fonts.load('51px WenKai', letter.join('')),
    document.fonts.load('93px Signature'),
    document.fonts.load('24px Display'),
  ])
  const date = formatDate(now)
  drawLetter(paper(back, grain), photo, date)
  drawPortrait(paper(front, grain), photo, date, elapsedAt(now).天)
  return date
}
