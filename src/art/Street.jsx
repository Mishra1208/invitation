import { Flower, Garland, Strand } from './Flora'
import { Elephant } from './Scenes'
import { scallop } from '../lib/geometry'

// World units: 1600 × 1100, anchored to the bottom, door centred on x = 800.
export const DOOR = { cx: 800, cy: 850, w: 190, h: 330 }
export const BOARD = { text: 'शादी का घर', x: 800, y: 617, size: 31, color: '#22315e' }
const HOLE = 'M705 1010V770C705 712 748 690 800 668C852 690 895 712 895 770V1010Z'

const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w * 0.55}C${x} ${y + w * 0.2} ${x + w * 0.3} ${y + w * 0.14} ${x + w / 2} ${y}C${x + w * 0.7} ${y + w * 0.14} ${x + w} ${y + w * 0.2} ${x + w} ${y + w * 0.55}V${y + h}Z`

const Window = ({ x, y, w, h, trim = '#fff3dc', shade = '#e3c79c', wood = '#8a4a24' }) => (
  <g>
    <path d={arch(x - 12, y - 16, w + 24, h + 16)} fill={trim} />
    <path d={arch(x - 5, y - 6, w + 10, h + 6)} fill={shade} />
    <path d={arch(x, y, w, h)} fill="#4a2213" />
    <path d={`M${x} ${y + h}V${y + w * 0.6}H${x + w * 0.3}V${y + h}ZM${x + w} ${y + h}V${y + w * 0.6}H${x + w * 0.7}V${y + h}Z`} fill={wood} />
    <path d={`M${x + w * 0.3} ${y + w * 0.6}V${y + h}M${x + w * 0.7} ${y + w * 0.6}V${y + h}M${x} ${y + w * 0.6}H${x + w}`} stroke="#c98548" strokeWidth="3" fill="none" />
    <rect x={x - 18} y={y + h} width={w + 36} height="9" rx="2" fill={trim} /><rect x={x - 18} y={y + h + 7} width={w + 36} height="4" fill={shade} />
  </g>
)

const Railing = ({ x, y, w }) => (
  <g>
    <rect x={x} y={y} width={w} height="8" fill="#fff3dc" /><rect x={x - 6} y={y + 44} width={w + 12} height="12" fill="#fff3dc" /><rect x={x - 6} y={y + 53} width={w + 12} height="5" fill="#dcbf92" />
    {Array.from({ length: Math.floor(w / 15) }, (_, i) => <path key={i} d={`M${x + 8 + i * 15} ${y + 8}q6 9 0 18q-6 9 0 18h5q6 -9 0 -18q-6 -9 0 -18z`} fill="#f3dfba" />)}
  </g>
)

const House = ({ x, w, top, body, shade, cols }) => {
  const cw = w / cols
  return (
    <g>
      <rect x={x} y={top} width={w} height={1010 - top} fill={body} />
      <rect x={x + w - 26} y={top} width="26" height={1010 - top} fill={shade} />
      <rect x={x - 10} y={top - 12} width={w + 20} height="18" fill="#fff3dc" /><rect x={x - 10} y={top + 4} width={w + 20} height="6" fill={shade} />
      <path d={Array.from({ length: Math.floor(w / 26) }, (_, i) => `M${x + 4 + i * 26} ${top - 12}v-16q9 -14 18 0v16z`).join('')} fill="#fff3dc" />
      {[0, 1].map((r) => Array.from({ length: cols }, (_, i) => <Window key={r + '-' + i} x={x + i * cw + cw * 0.3} y={top + 70 + r * 190} w={cw * 0.4} h={100} wood="#a05a2c" />))}
      <path d={Array.from({ length: cols }, (_, i) => arch(x + i * cw + cw * 0.18, top + 430, cw * 0.64, 1010 - top - 430)).join('')} fill={shade} />
      <rect x={x} y={top + 208} width={w} height="10" fill="#fff3dc" />
    </g>
  )
}

const Tree = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-9 0C-6 -90 -14 -140 -34 -190L-20 -196C-10 -170 -2 -150 2 -130C6 -160 18 -180 34 -200L44 -190C20 -150 12 -90 14 0Z" fill="#7a4a28" />
    {[[-52, -226, 58, '#4f7f3f'], [44, -232, 60, '#4f7f3f'], [-4, -282, 70, '#5f9349'], [-40, -262, 40, '#76aa57'], [26, -300, 36, '#86b864'], [58, -252, 28, '#76aa57']].map(([a, b, r, c], i) => <path key={i} d={scallop(r, 13)} transform={`translate(${a} ${b})`} fill={c} />)}
  </g>
)

export const Rickshaw = () => (
  <g>
    <ellipse cx="135" cy="172" rx="130" ry="8" fill="#000" opacity=".16" />
    <path d="M22 84C22 34 44 10 84 8H188C214 10 226 40 238 92Z" fill="#f7b718" /><path d="M22 84C22 34 44 10 84 8H100C70 20 52 50 50 88Z" fill="#d8930a" />
    <path d="M62 84V42H120V84ZM132 84V42H186C196 54 202 70 206 84Z" fill="#5b3a2a" /><path d="M188 42C200 54 210 72 214 88H226C218 62 208 44 198 36Z" fill="#cfe6ea" />
    <path d="M16 84H240C262 96 268 120 264 146H20C12 128 10 104 16 84Z" fill="#2f8a4e" /><path d="M16 128H267L264 146H20Z" fill="#1f6638" />
    <path d="M122 84V146" stroke="#1f6638" strokeWidth="4" /><circle cx="252" cy="112" r="9" fill="#fff3dc" />
    {[58, 226].map((x) => <g key={x}><circle cx={x} cy="150" r="24" fill="#2c1b18" /><circle cx={x} cy="150" r="11" fill="#d9cfc2" /></g>)}
    <Garland from={[30, 86]} to={[128, 86]} sag={16} s={13} /><Garland from={[128, 86]} to={[236, 88]} sag={16} s={13} />
  </g>
)

// Left door panel; the right one is the same picture mirrored.
export const DoorLeaf = () => (
  <g>
    <path d="M705 1010V770C705 712 748 690 800 668V1010Z" fill="#7a3f1c" /><path d="M705 1010V770C705 752 709 738 717 727V1010Z" fill="#5c2c11" />
    {[752, 836, 920].map((y) => <g key={y}><rect x="724" y={y} width="62" height="70" rx="3" fill="#5c2c11" /><rect x="729" y={y + 5} width="52" height="60" rx="2" fill="#94522a" /><path d={scallop(17, 8)} transform={`translate(755 ${y + 35})`} fill="#e0a93c" /><circle cx="755" cy={y + 35} r="6" fill="#7a3f1c" /></g>)}
    {[742, 828, 912, 998].map((y) => [730, 747, 764, 781].map((x) => <circle key={x + y} cx={x} cy={y} r="2.600" fill="#e0a93c" />))}
    <rect x="793" y="672" width="7" height="338" fill="#4a2213" />
    <circle cx="788" cy="886" r="8" fill="none" stroke="#f2c65a" strokeWidth="3.500" />
  </g>
)

// Satin ribbon and bow tied across the doors, in pieces so it can come undone.
const Satin = () => (<defs><linearGradient id="satin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f47ba9" /><stop offset=".45" stopColor="#d3145a" /><stop offset="1" stopColor="#96093f" /></linearGradient></defs>)
export const BandL = () => <g><Satin /><path d="M694 836Q748 846 800 838V858Q748 866 694 856Z" fill="url(#satin)" /></g>
export const BandR = () => <g><Satin /><path d="M906 836Q852 846 800 838V858Q852 866 906 856Z" fill="url(#satin)" /></g>
export const LoopL = () => <g><Satin /><path d="M800 848C782 812 744 808 740 832C736 862 776 872 800 848Z" fill="url(#satin)" /><path d="M796 847C782 828 760 820 752 832C750 846 774 856 796 847Z" fill="#7d0633" opacity=".55" /></g>
export const LoopR = () => <g><Satin /><path d="M800 848C818 812 856 808 860 832C864 862 824 872 800 848Z" fill="url(#satin)" /><path d="M804 847C818 828 840 820 848 832C850 846 826 856 804 847Z" fill="#7d0633" opacity=".55" /></g>
export const Knot = () => <g><Satin /><path d="M796 850C788 876 778 898 764 920L780 914L788 928C800 902 804 876 803 852Z" fill="#b80d4c" /><path d="M804 850C812 876 822 898 836 920L820 914L812 928C800 902 796 876 797 852Z" fill="#d3145a" /><rect x="789" y="835" width="22" height="25" rx="8" fill="url(#satin)" />
      <path d="M800 862V876" stroke="#f2b63c" strokeWidth="2" /><path d={scallop(6, 6)} transform="translate(800 882)" fill="#f2b63c" /></g>

// Everything outside the doorway. The doorway itself is a see-through hole.
export const Back = () => (
  <g>
      <defs>
        <linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0e6" /><stop offset=".6" stopColor="#fdeed3" /><stop offset="1" stopColor="#fbdcb0" /></linearGradient>
        <linearGradient id="pista" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b3cba4" /><stop offset="1" stopColor="#8fb08c" /></linearGradient>
        <clipPath id="doorway"><path clipRule="evenodd" d={`M-800 -1200H2400V1500H-800Z${HOLE}`} /></clipPath>
      </defs>
      <g clipPath="url(#doorway)">
        <rect x="-800" y="-1200" width="3200" height="2400" fill="url(#day)" />
        <rect x="-800" y="-1200" width="3200" height="1200" fill="#bfe0e6" />
        <g fill="#fffaf0" opacity=".9">{[[560, 210, 1], [1060, 150, 0.8], [200, 160, 1.1], [1400, 250, 1]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-80 20C-100 -4 -66 -22 -46 -12C-34 -46 18 -46 28 -14C52 -30 92 -10 80 20Z" />)}</g>
        <House x={20} w={420} top={470} body="#e6b3b6" shade="#c98e98" cols={4} />
        <House x={1160} w={420} top={440} body="#efcf9f" shade="#d2a56c" cols={4} />
        <Tree x={470} y={1010} s={1.25} /><Tree x={1140} y={1010} s={1.35} />

        {/* the wedding house */}
        <rect x="530" y="400" width="540" height="610" fill="url(#pista)" />
        <rect x="1044" y="400" width="26" height="610" fill="#739472" />
        <path d={Array.from({ length: 20 }, (_, i) => `M${534 + i * 27} 374v-18q9 -16 18 0v18z`).join('')} fill="#fff3dc" />
        <path d="M690 374C690 340 740 330 800 296C860 330 910 340 910 374Z" fill="#fff3dc" /><path d="M716 374C722 350 760 344 800 318C840 344 878 350 884 374Z" fill="#e9b8a6" /><path d={scallop(15, 8)} transform="translate(800 356)" fill="#fff3dc" />
        <rect x="516" y="372" width="568" height="24" fill="#fff3dc" /><rect x="516" y="393" width="568" height="8" fill="#dcbf92" />
        {[536, 1034].map((x) => <g key={x}><rect x={x} y="401" width="30" height="609" fill="#fff3dc" /><rect x={x + 21} y="401" width="9" height="609" fill="#e6cfa4" /></g>)}
        <Window x={596} y={446} w={52} h={92} /><Window x={952} y={446} w={52} h={92} />
        <Window x={716} y={440} w={46} h={98} /><Window x={777} y={432} w={46} h={106} /><Window x={838} y={440} w={46} h={98} />
        <Railing x={698} y={520} w={204} />
        <Garland from={[560, 408]} to={[690, 408]} sag={30} s={19} /><Garland from={[690, 408]} to={[910, 408]} sag={24} s={19} /><Garland from={[910, 408]} to={[1040, 408]} sag={30} s={19} />
        {[690, 910].map((x) => <Strand key={x} x={x} y={408} len={96} s={17} delay={x / 90} />)}
        <Window x={592} y={772} w={58} h={120} /><Window x={950} y={772} w={58} h={120} />

        {/* carved door surround */}
        <path fillRule="evenodd" fill="#fff3dc" d="M676 1010V752C676 690 736 660 800 636C864 660 924 690 924 752V1010ZM705 1010V770C705 712 748 690 800 668C852 690 895 712 895 770V1010Z" />
        <path d="M690 1010V760C690 702 742 676 800 652C858 676 910 702 910 760V1010" fill="none" stroke="#d9a06a" strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
        <path fillRule="evenodd" fill="#d9b98a" d="M700 1010V768C700 708 746 686 800 662C854 686 900 708 900 768V1010H895V770C895 712 852 690 800 668C748 690 705 712 705 770V1010Z" />

        {/* ground */}
        <rect x="-800" y="1010" width="3200" height="500" fill="#c9a983" /><rect x="-800" y="1006" width="3200" height="12" fill="#e9d3ae" />
        <path d={Array.from({ length: 34 }, (_, i) => `M${-60 + i * 52} 1018l${(i - 16.5) * 6} 90`).join('') + 'M-60 1046H1660M-60 1076H1660'} stroke="#b08f68" strokeWidth="2" fill="none" />
        <path d="M672 1010H928L948 1034H652Z" fill="#fff3dc" /><path d="M652 1034H948V1044H652Z" fill="#dcbf92" />
        <g transform="translate(800 1072) scale(1 .42)"><path d={scallop(96, 18)} fill="#f08c00" /><path d={scallop(76, 16)} fill="#fff3dc" /><path d={scallop(60, 12)} fill="#d3145a" /><path d={scallop(36, 10)} fill="#ffc21f" /><path d={scallop(16, 8)} fill="#b80d4c" /></g>
      </g>
  </g>
)

export const Birds = () => (<g stroke="#4a2c33" strokeWidth="3" fill="none" strokeLinecap="round">{[[958, 296], [984, 276], [1016, 290], [1040, 264], [420, 330], [452, 306], [486, 322]].map(([x, y]) => <path key={x} d={`M${x - 11} ${y - 5}Q${x - 4} ${y - 9} ${x} ${y}Q${x + 4} ${y - 9} ${x + 11} ${y - 5}`} />)}</g>)

// Board frame and garlands that hang in front of the doors.
export const Front = () => (
  <g>
      {/* the board */}
      <path d="M706 566V588M894 566V588" stroke="#5c2c11" strokeWidth="3" />
      <path d="M672 586H928Q920 606 928 626H672Q680 606 672 586Z" fill="#f5cf6b" stroke="#22315e" strokeWidth="4" /><path d="M683 592H917Q911 606 917 620H683Q689 606 683 592Z" fill="none" stroke="#22315e" strokeWidth="1.500" />

      <Garland from={[682, 660]} to={[800, 640]} sag={44} s={20} leaves /><Garland from={[800, 640]} to={[918, 660]} sag={44} s={20} leaves />
      <Flower x={800} y={642} s={30} kind="rose" />
      {[684, 916].map((x) => <Strand key={x} x={x} y={660} len={300} s={20} delay={x / 70} />)}
  </g>
)
