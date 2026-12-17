import { MARQUEE_ITEMS } from '../data/site';
import { StarBurst } from './icons';

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee__group" aria-hidden={hidden ? 'true' : undefined}>
      {MARQUEE_ITEMS.map((item) => (
        <span className="marquee__item" key={item}>
          <span>{item}</span>
          <StarBurst className="marquee__star" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="marquee" role="group" aria-label="Tools and practices I work with">
      <div className="marquee__track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
