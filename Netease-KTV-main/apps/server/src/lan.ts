import { networkInterfaces } from 'node:os'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

export function selectLan(interfaces: ReturnType<typeof networkInterfaces>, preferred: string) {
  const names = Object.keys(interfaces).filter(n => /^en\d+$/.test(n))
  for (const name of [preferred, ...names]) {
    if (!names.includes(name)) continue
    const ip = interfaces[name]?.find(a => a.family === 'IPv4' && !a.internal &&
      /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address))
    if (ip) return ip.address
  }
  return ''
}

export async function lanUrl(port: number) {
  let preferred = ''
  if (process.platform !== 'darwin') return ''
  try {
    const { stdout } = await promisify(execFile)('/sbin/route', ['-n', 'get', 'default'], { timeout: 1500 })
    preferred = stdout.match(/interface:\s*(\S+)/)?.[1] ?? ''
  } catch { /* Wi-Fi may be connected without a default route. */ }
  const ip = selectLan(networkInterfaces(), preferred)
  return ip ? `http://${ip}:${port}` : ''
}
