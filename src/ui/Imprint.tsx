// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Stefan Hermann (CNC Kitchen) <stefan@cnckitchen.com>

// Imprint (Impressum) + privacy policy — German legal requirement
// (§ 5 DDG / Art. 13 DSGVO). Opened from the status strip.

import type { ReactNode } from 'react'
import { plugins } from '../plugins/registry'
import { useStore } from '../state/store'
import { APP_VERSION } from '../version'
import { useModal } from './modalFocus'
import { useT } from '../i18n/react'
import { focus, keepsOnDevice } from '../app/focus'

const sdkSource = 'https://github.com/rotatrix/openaxis/tree/ts/v1.1.0'
const noticesBase = import.meta.env.BASE_URL + 'licenses/openaxis/'

export function ImprintModal() {
  const open = useStore((s) => s.imprintOpen)
  const close = useStore((s) => s.openImprint)
  const t = useT()

  // Escape closes it; the focus is in it while it is open (modalFocus).
  const dialog = useModal(open, () => close(false))

  if (!open) return null
  // The plugins' notices on the third-party software they ship.
  const notices = plugins().flatMap((p) => (p.notices ? [{ id: p.id, Notices: p.notices }] : []))
  // Part of a site with an imprint and a privacy policy of its own
  // (app/focus.ts): what this window owes is the version and the notices on
  // the software it ships; for the rest it points at the site's pages.
  const legal = focus()?.legal
  if (legal) {
    const page = (href: string) => (c: ReactNode) => (
      <a href={href} target="_blank" rel="noopener">
        {c}
      </a>
    )
    return (
      <div className="modalback" onClick={() => close(false)}>
        <div
          ref={dialog}
          className="modal imprint"
          data-test="imprint-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="imprint-title"
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modalhead">
            <h2 id="imprint-title">{t('imprint.title')}</h2>
            <button className="x" onClick={() => close(false)} aria-label={t('common.close')}>
              ×
            </button>
          </div>
          <p className="dim" data-test="imprint-version">
            {t('imprint.version.tool', { name: focus()!.brand.name, version: APP_VERSION })}
          </p>
          <p data-test="imprint-site">
            {t.rich('imprint.site', { site: legal.site }, { imprint: page(legal.imprint), privacy: page(legal.privacy) })}
          </p>
          <p>{t(keepsOnDevice() ? 'imprint.site.local' : 'imprint.site.local.nothingKept')}</p>
          {notices.length > 0 && (
            <>
              <h3>{t('imprint.thirdParty')}</h3>
              {notices.map(({ id, Notices }) => (
                <Notices key={id} />
              ))}
            </>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="modalback" onClick={() => close(false)}>
      <div
        ref={dialog}
        className="modal imprint"
        data-test="imprint-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="imprint-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modalhead">
          <h2 id="imprint-title">{t('imprint.title')}</h2>
          <button className="x" onClick={() => close(false)} aria-label={t('common.close')}>
            ×
          </button>
        </div>
        <p className="dim" data-test="imprint-version">
          {t('imprint.version', { version: APP_VERSION })}
        </p>

        <p>{t.rich('imprint.preview', undefined, {
          source: c => <a href="https://github.com/rotatrix/ScanRuler/tree/rotatrix-preview">{c}</a>,
        })}</p>
        <p>{t.rich('imprint.sdk', undefined, {
          source: c => <a href={sdkSource}>{c}</a>,
          license: c => <a href={noticesBase + 'LICENSE'}>{c}</a>,
          notices: c => <a href={noticesBase + 'LEGAL.md'}>{c}</a>,
        })}</p>

        {notices.length > 0 && (
          <>
            <h3>{t('imprint.thirdParty')}</h3>
            {notices.map(({ id, Notices }) => (
              <Notices key={id} />
            ))}
          </>
        )}

        <h3>{t('imprint.privacy')}</h3>
        <ul>
          <li>
            {t.rich('imprint.hosting', undefined, {
              policy: (c) => (
                <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
                  {c}
                </a>
              ),
            })}
          </li>
          <li>{t('imprint.local')}</li>
          <li>{t('imprint.storage')}</li>
          <li>{t.rich('imprint.links')}</li>
          <li>{t('imprint.noTracking')}</li>
          <li>{t('imprint.external')}</li>
          <li>{t('imprint.rights')}</li>
        </ul>
      </div>
    </div>
  )
}
