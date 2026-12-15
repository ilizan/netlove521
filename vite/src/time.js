// 沿用旧站的浏览器本地时间。旧版 setFullYear(2012, 12, 31) 实际进位到次年一月。
const start = new Date(2013, 0, 31, 21, 4)
const pad = value => String(value).padStart(2, '0')

export function formatDate(date) {
  return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('.')
}

export const since = formatDate(start)

export function elapsedAt(now) {
  const seconds = Math.floor((now - start) / 1000)
  return {
    天: Math.floor(seconds / 86400),
    时: pad(Math.floor(seconds / 3600) % 24),
    分: pad(Math.floor(seconds / 60) % 60),
    秒: pad(seconds % 60),
  }
}
