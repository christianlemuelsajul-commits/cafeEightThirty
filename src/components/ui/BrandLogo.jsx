import logoSrc from '../../assets/cafe-eight-thirty-logo.svg'

function BrandLogo({ className = '', inverted = false, style }) {
  return (
    <img
      src={logoSrc}
      alt="Cafe Eight Thirty 830 Coffee Shop Boracay Logo"
      style={style}
      className={`${className} ${inverted ? 'brightness-0 invert' : ''}`.trim()}
    />
  )
}

export default BrandLogo
