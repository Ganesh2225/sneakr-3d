import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'ghost' | 'light'

const styles: Record<Variant, string> = {
  primary:
    'bg-ember text-ink hover:bg-ember-soft shadow-[0_10px_40px_rgba(255,90,31,0.28)]',
  ghost:
    'border border-white/20 bg-white/5 text-white hover:border-ember hover:text-ember',
  light: 'bg-white text-ink hover:bg-mist',
}

type Common = {
  children: ReactNode
  variant?: Variant
  className?: string
}

type ButtonProps = Common & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined }
type LinkProps = Common & { to: string; onClick?: () => void }

export function Button(props: ButtonProps | LinkProps) {
  const variant = props.variant ?? 'primary'
  const className = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.16em] uppercase transition ${styles[variant]} ${props.className ?? ''}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={className} onClick={props.onClick}>
        {props.children}
      </Link>
    )
  }

  const { children, variant: _variant, className: _className, to: _to, type = 'button', ...rest } = props as ButtonProps
  return (
    <button type={type} className={className} {...rest}>
      {children}
    </button>
  )
}
