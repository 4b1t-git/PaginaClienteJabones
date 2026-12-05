import { ArrowIcon, LeafIcon } from './Icons'
import type { Product } from '../types'
import { getImageSrcSet } from '../utils/assets'

interface HeroProps {
  product: Product
}

export const Hero = ({ product }: HeroProps) => {
  const imageSrcSet = getImageSrcSet(product.image)
  // Photos fill the arch; vector illustrations keep the floating, tilted composition.
  const visualClassName = imageSrcSet ? 'hero__visual hero__visual--photo' : 'hero__visual'

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">
          <LeafIcon /> Jabón botánico, elaborado sin prisa
        </p>
        <h1 id="hero-title">
          Rituales cotidianos,
          <em> cultivados en el campo.</em>
        </h1>
        <p className="hero__lede">
          Jabones de proceso en frío inspirados en plantas enteras, un curado paciente y la convicción de que los
          objetos útiles también pueden sentirse extraordinarios.
        </p>
        <div className="hero__actions">
          <a className="button button--dark" href="#shop">
            Explora el lote <ArrowIcon />
          </a>
          <a className="text-link" href="#method">
            Por qué curamos durante seis semanas <ArrowIcon />
          </a>
        </div>
        <dl className="hero__notes" aria-label="Estándares del producto">
          <div>
            <dt>01</dt>
            <dd>Aceites vegetales primero</dd>
          </div>
          <div>
            <dt>02</dt>
            <dd>Paquetes sin plástico</dd>
          </div>
          <div>
            <dt>03</dt>
            <dd>Elaborados en lotes pequeños</dd>
          </div>
        </dl>
      </div>

      <div className={visualClassName} aria-label={`Selección diaria: ${product.name}`}>
        <div className="hero__shape hero__shape--clay" />
        <div className="hero__shape hero__shape--olive" />
        <img
          key={product.id}
          src={product.image}
          srcSet={imageSrcSet}
          sizes="(max-width: 900px) 100vw, 50vw"
          fetchPriority="high"
          alt={product.imageAlt}
        />
        <p className="hero__caption">
          <span>Selección diaria</span> {product.name} / {product.subtitle}
        </p>
        <span className="hero__seal" aria-hidden="true">
          Selección
          <br />
          diaria
        </span>
      </div>
    </section>
  )
}
