import type { SVGProps } from 'react'
import type { Language } from './i18n'
type Props = SVGProps<SVGSVGElement>
const defaults = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
export const Arrow = (props: Props) => <svg {...defaults} {...props}><path d="M5 19 19 5M5 5h14v14" /></svg>
export const ArrowUp = (props: Props) => <svg {...defaults} {...props}><path d="M12 20V4m-7 7 7-7 7 7" /></svg>
export const CloseIcon = (props: Props) => <svg {...defaults} {...props}><path d="m6 6 12 12M6 18 18 6" /></svg>
export const MenuIcon = (props: Props) => <svg {...defaults} {...props}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
export const Flower = (props: Props) => <svg {...defaults} viewBox="0 0 48 48" {...props}>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 0C-8-8-7-19 0-20C7-19 8-8 0 0Z" transform={`translate(24 24) rotate(${i * 45})`} />)}<circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" /></svg>
const flagFiles = { mk: 'mk', en: 'gb', sq: 'al' }
export const Flag = ({ language }: { language: Language }) => <img className="flag-icon" src={`/flags/${flagFiles[language]}.svg`} alt="" aria-hidden="true" width="24" height="18" />
