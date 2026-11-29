import { BrandMark } from './BrandMark'

type WordmarkProps = {
  className?: string
}

export function Wordmark({ className = '' }: WordmarkProps) {
  return (
    <span className={`wordmark ${className}`.trim()}>
      <BrandMark className="wordmark__mark" />
      <span className="wordmark__text">SOLACE</span>
    </span>
  )
}
