import { useEffect, useRef, type CSSProperties } from 'react'
import { languages, type Language } from './i18n'

type Props = {
 open: boolean
 onClose: () => void
 language: Language
 onLanguageChange: (language: Language) => void
 t: (text: string) => string
}
export default function MobileMenu({ open, onClose, language, onLanguageChange, t }: Props) {
 const dialog = useRef<HTMLDialogElement>(null)
 useEffect(() => {
  if (!open) { dialog.current?.close(); return }
  const panel = dialog.current
  if (!panel) return
  const previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  panel.showModal()
  return () => {
   document.body.style.overflow = previousOverflow
   panel.close()
  }
 }, [open, onClose])
 return <dialog ref={dialog} id="mobile-navigation" className="mobile-menu" aria-label={t('Главна навигација')} onCancel={onClose} onClose={onClose}>
  <div className="mobile-menu-top">
   <a className="mobile-menu-brand" href="#home" onClick={onClose}>{t('ЧОКОЛЕНД')}<span>{t('СЛАТКАРНИЦА')}</span></a>
   <button className="mobile-menu-close" onClick={onClose} aria-label={t('Затвори ×')} autoFocus><span aria-hidden="true" /></button>
  </div>
  <div className="mobile-menu-content">
   <p className="eyebrow">{t('НАШАТА СЛАТКА ПРИКАЗНА')}</p>
   <nav aria-label={t('Главна навигација')}>
    {[['#cakes', 'Нашите торти'], ['#occasions', 'За секој повод'], ['#about', 'Нашата приказна'], ['#contact', 'Да разговараме']].map(([href, label], index) => <a key={href} href={href} onClick={onClose} style={{ '--link-order': index } as CSSProperties}><span className="mobile-menu-number">0{index + 1}</span><span>{t(label)}</span><span className="mobile-menu-arrow" aria-hidden="true">↗</span></a>)}
   </nav>
  </div>
  <div className="mobile-menu-bottom">
   <div className="mobile-menu-languages" role="group" aria-label={t('Јазик')}>{languages.map(item => <button key={item.code} lang={item.code} aria-pressed={language === item.code} onClick={() => onLanguageChange(item.code)}><span aria-hidden="true">{item.flag}</span> {item.label}</button>)}</div>
   <p>{t('Малку љубов.')} <em>{t('Многу чоколадо.')}</em></p>
  </div>
 </dialog>
}
