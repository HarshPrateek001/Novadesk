import React, { useEffect, useRef } from 'react';
import { Check, Cloud, Code2, Package, ShoppingBag, Store, Truck, Users, X } from 'lucide-react';
import './JourneyVisual.css';

const blue = '#3536ed';
const ink = '#111b51';

function Discovery({ pickup }) {
  const nodes = [
    [16, 37, Users, 'Customers', 'Guest checkout'],
    [16, 161, Package, 'Products', 'Cardamom'],
    [484, 37, ShoppingBag, 'Order', 'Online payment'],
    [484, 161, pickup ? Store : Truck, 'Fulfilment', pickup ? 'Store pickup' : 'Home delivery'],
  ];
  return <>
    {nodes.map(([x, y, Icon, label, text]) => {
      const start = x < 200 ? x + 160 : x;
      return <g key={label}>
        <path className="jv-path" d={`M${start} ${y + 35} Q330 ${y + 35} 330 135`} />
        <g className="jv-in">
          <rect x={x} y={y} width="160" height="70" rx="13" fill="white" stroke="#c8d5ff" />
          <Icon x={x + 12} y={y + 13} size={19} color={blue} />
          <text x={x + 38} y={y + 28} fontSize="15" fontWeight="700">{label}</text>
          <text x={x + 13} y={y + 53} fontSize="15" fill="#475589">{text}</text>
        </g>
      </g>;
    })}
    <g className="jv-laptop">
      <rect x="211" y="49" width="238" height="161" rx="13" fill={ink} />
      <rect x="219" y="57" width="222" height="145" rx="7" fill="#fff" />
      <path d="M195 209H465L456 220H204Z" fill="#8897c3"/>
      <path d="M195 209H465L461 214H199Z" fill="#d5ddfa"/>
      <rect x="234" y="74" width="32" height="32" rx="8" fill={blue} />
      <Store x="240" y="80" size={20} color="white" />
      <text x="277" y="95" fontSize="17" fontWeight="750">Store brief</text>
      {['Catalogue','Checkout',pickup ? 'Pickup location' : 'Delivery address'].map((item,i) =>
        <g key={item} className="jv-in">
          <Check x="236" y={117+i*24} size={17} color={blue} strokeWidth={3} />
          <text x="264" y={131+i*24} fontSize="15">{item}</text>
        </g>)}
    </g>
  </>;
}

function Planning({ week }) {
  return <>
    <rect x="44" y="22" width="572" height="224" rx="16" fill="white" />
    <text x="68" y="58" fontWeight="700" fontSize="18">Store plan</text>
    {['Catalogue','Checkout','Orders'].map((label,i) =>
      <g key={label}>
        <rect x={211+i*130} y="34" width="122" height="198" rx="10" fill={week === i ? '#e6ebff' : '#f6f8ff'} />
        <text x={272+i*130} y="58" fontWeight="700" fontSize="15" textAnchor="middle">Week {i+1}</text>
        <text x="68" y={107+i*52} fontSize="17" fontWeight={week === i ? 750 : 500}>{label}</text>
        <rect className="jv-grow" x={219+i*130} y={84+i*52} width="106" height="30" rx="8" fill={week === i ? blue : '#aabafa'} />
        {i < 2 && <path className="jv-path" d={`M${325+i*130} ${99+i*52} h12 v52 h12`} />}
      </g>)}
  </>;
}

function Design({ quantity }) {
  return <>
    <g className="jv-wire">
      <rect x="100" y="30" width="460" height="209" rx="9" fill="#fff" stroke="#829bec" />
      <path d="M100 65H560M128 92H302V207H128ZM330 100H523M330 128H490M330 156H463M330 192H410" stroke="#a6baf3" strokeWidth="6" fill="none" />
    </g>
    <image className="jv-reveal" href="/images/projects/buy-elaichi-storefront.webp" x="32" y="12" width="596" height="236" preserveAspectRatio="xMidYMid meet" />
    <g className="jv-in">
      <rect x="235" y="218" width="190" height="40" rx="20" fill={blue} />
      <ShoppingBag x="252" y="228" size={19} color="white"/>
      <text x="285" y="244" fontSize="16" fill="white" fontWeight="700">{quantity} {quantity === 1 ? 'pack' : 'packs'} in cart</text>
    </g>
  </>;
}

function Testing({ scenario, total }) {
  const failed = scenario === 1 || scenario === 2;
  const color = failed ? '#be3549' : scenario === 0 ? '#08795e' : blue;
  const Icon = failed ? X : scenario === 0 ? Check : ShoppingBag;
  return <>
    <rect x="42" y="27" width="358" height="216" rx="16" fill={ink} />
    <Code2 x="65" y="46" size={22} color="#9eb6ff" />
    <text x="98" y="63" fill="#e0eaff" fontSize="16">checkout.js</text>
    {['const cart = getCart()', 'if (inStock(cart)) {', '  await pay(cart.total)', '  confirmOrder()', '}'].map((line,i) =>
      <text className="jv-code" key={line} x="65" y={102+i*27} fontSize="16" fontFamily="monospace" xmlSpace="preserve" fill={i===2 ? '#77f2df' : '#d0dcff'}>{line}</text>)}
    <g className="jv-in">
      <rect x="362" y="49" width="258" height="173" rx="16" fill="white" stroke="#d7e1ff" />
      <circle cx="491" cy="95" r="26" fill={color} fillOpacity=".1" />
      <Icon x="477" y="81" size={28} color={color} />
      <text x="491" y="151" textAnchor="middle" fontWeight="750" fontSize="18" fill={color}>{['Order confirmed','Payment declined','Sold out'][scenario] || 'Ready to test'}</text>
      <text x="491" y="183" textAnchor="middle" fontSize="16">{failed ? 'No charge' : total}</text>
    </g>
  </>;
}

function Launch({ done }) {
  const complete = done.length === 3;
  return <>
    <rect x="60" y="26" width="540" height="218" rx="18" fill="white"/>
    <Cloud x="90" y="48" size={36} color={blue}/>
    <text x="140" y="74" fontSize="20" fontWeight="750">{complete ? 'Demo store live' : 'Launch readiness'}</text>
    <text x="564" y="74" textAnchor="end" fontWeight="750" fill={blue} fontSize="20">{Math.round(done.length*100/3)}%</text>
    <rect x="94" y="95" width="470" height="10" rx="5" fill="#e6ecff"/>
    <rect className="jv-grow" x="94" y="95" width={470*done.length/3} height="10" rx="5" fill={blue}/>
    {['Order and receipt','Notifications','Admin handover'].map((label,i) =>
      <g key={label} className="jv-in">
        <text x="95" y={141+i*34} fontSize="16">{label}</text>
        <text x="563" y={141+i*34} textAnchor="end" fontWeight="700" fontSize="15" fill={done.includes(i) ? '#08795e' : '#66759d'}>{done.includes(i) ? 'Checked' : 'Pending'}</text>
      </g>)}
  </>;
}

export default function JourneyVisual({ index, mode, week, quantity, scenario, total, done }) {
  const root = useRef(null);
  useEffect(() => {
    const node = root.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let context;
    let disposed = false;
    let timeline;
    async function sync() {
      if (disposed) return;
      if (!visible || motion.matches) {
        timeline?.pause();
        if (motion.matches) context?.revert();
        if (motion.matches) context = timeline = undefined;
        return;
      }
      if (timeline) return timeline.play();
      const engine = await import('gsap').catch(() => null);
      if (!engine) return;
      const { gsap } = engine;
      if (disposed || !visible || motion.matches || timeline) return;
      context = gsap.context(() => {
        timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });
        const animate = (selector, options, at = 0) => {
          const items = node.querySelectorAll(selector);
          if (items.length) timeline.from(items, options, at);
        };
        animate('.jv-in', { opacity: 0, y: 12, duration: .48, stagger: .11 }, .15);
        animate('.jv-grow', { scaleX: 0, transformOrigin: 'left center', duration: .75, stagger: .22 });
        animate('.jv-path', { strokeDashoffset: 190, duration: 1.4, ease: 'none' });
        animate('.jv-code', { opacity: 0, x: -8, duration: .25, stagger: .17 });
        animate('.jv-reveal', { opacity: 0, y: 8, duration: .8 }, .58);
        const wire = node.querySelector('.jv-wire');
        if (wire) timeline.fromTo(wire, { opacity: 1 }, { opacity: 0, duration: .55 }, .5);
        animate('.jv-laptop', { y: 5, duration: 2.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      }, node);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node);
    motion.addEventListener('change', sync);
    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener('change', sync);
      context?.revert();
    };
  }, [index]);

  return (
    <div className="journey-art" ref={root} aria-hidden="true"
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--tilt', ((event.clientX - box.left) / box.width - .5) * 9 + 'deg');
      }}
      onPointerLeave={event => event.currentTarget.style.removeProperty('--tilt')}>
      <svg key={index} viewBox="0 0 660 270" focusable="false">
        {index === 0 && <Discovery pickup={mode === 1} />}
        {index === 1 && <Planning week={week} />}
        {index === 2 && <Design quantity={quantity} />}
        {index === 3 && <Testing scenario={scenario} total={total} />}
        {index === 4 && <Launch done={done} />}
      </svg>
    </div>
  );
}
