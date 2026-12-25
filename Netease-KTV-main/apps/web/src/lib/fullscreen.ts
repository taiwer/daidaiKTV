import { useEffect, useState } from 'react'
import { toast } from './hooks'

type FsDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void }
type FsElement = HTMLElement & { webkitRequestFullscreen?: () => void }

/** 全屏: the whole page fills the screen (handy on a 点歌台 tablet / kiosk). */
export function useFullscreen() {
  const doc = document as FsDocument
  const current = () => !!(doc.fullscreenElement ?? doc.webkitFullscreenElement)
  const [on, setOn] = useState(current)
  useEffect(() => {
    const update = () => setOn(current())
    document.addEventListener('fullscreenchange', update)
    document.addEventListener('webkitfullscreenchange', update)
    return () => {
      document.removeEventListener('fullscreenchange', update)
      document.removeEventListener('webkitfullscreenchange', update)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const el = document.documentElement as FsElement
  // iPhone Safari has no page fullscreen at all: the button is hidden there.
  const supported = !!(el.requestFullscreen || el.webkitRequestFullscreen)
  const toggle = () => {
    if (current()) {
      if (doc.exitFullscreen) void doc.exitFullscreen().catch(() => {})
      else doc.webkitExitFullscreen?.()
      return
    }
    if (el.requestFullscreen) void el.requestFullscreen().catch(() => toast('浏览器不允许全屏', 'error'))
    else el.webkitRequestFullscreen?.()
  }
  return { on, supported, toggle }
}

