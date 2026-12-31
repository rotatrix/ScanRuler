// SPDX-License-Identifier: AGPL-3.0-only
import { useEffect, useRef } from 'react'
import { useT } from '../i18n/react'

const welcomeKey = 'rotatrix.scanruler.preview.welcome.v1'

export function PreviewWelcome() {
  const t = useT()
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    try { if (localStorage.getItem(welcomeKey)) return } catch { /* storage blocked */ }
    dialog.current?.showModal()
  }, [])
  const remember = () => {
    try { localStorage.setItem(welcomeKey, 'seen') } catch { /* storage blocked */ }
  }
  return (
    <dialog ref={dialog} id="rotatrix-preview" aria-labelledby="preview-title" onClose={remember}>
      {/* i18n-ok: the product's name */}
      <h2 id="preview-title">Rotatrix for ScanRuler</h2>
      <p>{t('shell.preview.welcome')}</p>
      <p>{t('shell.preview.permission')}</p>
      <p>{t('shell.preview.signature')}</p>
      <form method="dialog"><button autoFocus>{t('shell.preview.open')}</button></form>
    </dialog>
  )
}
