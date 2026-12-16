import { Flower } from './Flora'
import { scallop } from '../lib/geometry'

// ── Elephant for the baraat ─────────────────────────────────
export function Elephant({ skin = '#7a6479', dark = '#594560', cloth = '#c3142f', hem = '#f2b63c', rider = true, stride = 0, raised = false, ...p }) {
  const leg = (x, c, k) => (
    <g key={x} transform={`rotate(${k ? stride : -stride} ${x + 23} 190)`}>
      <path d={`M${x} 190H${x + 46}L${x + 43} 300H${x + 3}Z`} fill={c} />
      <rect x={x + 1} y="272" width="44" height="10" rx="5" fill={hem} />
      <path d={`M${x} 300Q${x + 23} 286 ${x + 46} 300Z`} fill="#f7e3c4" />
    </g>
  )
  return (
    <svg viewBox="0 -130 430 440" overflow="visible" aria-hidden="true" {...p}>
      {leg(108, dark, 1)}{leg(228, dark, 0)}
      <path className="tail" d="M66 140C44 160 48 200 40 226" stroke={dark} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M62 170C56 96 112 62 180 62C244 62 284 88 290 140V220C250 244 110 246 74 222C66 208 63 190 62 170Z" fill={skin} />
      {leg(74, skin, 0)}{leg(204, skin, 1)}
      {raised ? (
        <><path d="M262 84C300 62 340 70 356 102C372 112 384 94 381 64C378 30 396 4 424 9C448 14 447 46 427 47C416 47 420 33 412 37C403 42 411 62 413 84C417 142 388 190 346 190C334 191 326 190 318 184C296 190 268 176 258 150Z" fill={skin} /><path d="M346 190C388 190 417 142 413 84C411 62 403 42 412 37C398 36 396 58 399 84C402 132 382 168 336 176Z" fill={dark} /></>
      ) : (
        <><path d="M262 84C300 62 350 78 356 128C362 176 350 214 360 232C368 246 384 242 390 226C394 214 408 218 407 232C402 264 366 276 342 256C320 236 326 204 318 184C296 190 268 176 258 150Z" fill={skin} />
      <path d="M318 184C326 204 320 236 342 256C366 276 402 264 407 232C396 252 372 260 354 244C338 228 344 196 336 172Z" fill={dark} /></>
      )}
      <path d="M322 180C334 204 356 208 376 198C368 218 332 224 310 192Z" fill="#fff4dc" />
      <circle cx="326" cy="134" r="5" fill="#2b0720" /><path d="M315 124Q326 116 337 124" stroke="#2b0720" strokeWidth="3" fill="none" />
      <path d="M268 82C296 66 334 70 348 98C330 104 322 118 318 136C300 124 280 110 268 82Z" fill={cloth} />
      <path d="M268 82C280 110 300 124 318 136C322 118 330 104 348 98" stroke={hem} strokeWidth="6" fill="none" />
      <Flower x={314} y={100} s={30} kind="yellow" />
      <path className="ear" d="M270 96C236 82 212 118 222 158C232 188 262 186 274 162C286 138 290 106 270 96Z" fill={dark} />
      <path d="M100 74C150 58 206 58 250 76L258 198C210 214 140 214 92 198Z" fill={cloth} />
      <path d="M92 198C140 214 210 214 258 198L257 180C210 196 140 196 93 180Z" fill={hem} />
      {[104, 130, 156, 182, 208, 234].map((x) => <circle key={x} cx={x + 4} cy="216" r="6" fill={hem} />)}
      <path d={scallop(32, 12)} transform="translate(175 130)" fill={hem} /><path d={scallop(20, 8)} transform="translate(175 130)" fill={cloth} /><circle cx="175" cy="130" r="7" fill={hem} />
      {rider && (
        <g>
          <rect x="112" y="34" width="126" height="32" rx="6" fill={hem} />
          <rect x="120" y="42" width="110" height="10" rx="5" fill={cloth} />
          {[122, 224].map((x) => <rect key={x} x={x} y="-34" width="7" height="70" fill="#d48f16" />)}
          <path d="M142 36C142 6 158 0 175 0C192 0 208 6 208 36Z" fill="#fff4dc" />
          <path d="M175 0C192 0 208 6 208 36H188C190 18 186 6 175 0Z" fill="#e8cf9e" />
          <path d="M160 2L192 36" stroke="#c3142f" strokeWidth="8" />
          <circle cx="175" cy="-14" r="16" fill="#b87545" />
          <path d="M156 -16C154 -40 198 -44 196 -14C184 -24 168 -24 156 -16Z" fill="#d3145a" />
          <path d="M176 -38L182 -56L188 -36Z" fill={hem} />
          <path d="M98 -34C110 -82 148 -92 175 -112C202 -92 240 -82 252 -34Z" fill={cloth} />
          <path d="M175 -112C202 -92 240 -82 252 -34H206C212 -70 196 -96 175 -112Z" fill="#000" opacity=".2" />
          <path d="M98 -36q12.800 20 25.600 0q12.800 20 25.600 0q12.800 20 25.600 0q12.800 20 25.600 0q12.800 20 25.600 0q12.800 20 25.600 0Z" fill={hem} />
          <circle cx="175" cy="-116" r="7" fill={hem} />
        </g>
      )}
    </svg>
  )
}

// ── Sacred fire ─────────────────────────────────────────────
export const Agni = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="flames">
      <path className="flicker" d="M0 -210C40 -150 92 -110 80 -40C74 0 40 14 0 14C-40 14 -76 0 -82 -42C-88 -86 -54 -98 -48 -140C-30 -124 -26 -112 -24 -96C-8 -124 -4 -160 0 -210Z" fill="#e8590c" />
      <path className="flicker" style={{ animationDelay: '-.5s', animationDuration: '.9s' }} d="M6 -146C30 -104 60 -78 52 -30C46 2 26 12 0 12C-28 12 -52 0 -54 -32C-56 -62 -34 -70 -28 -98C-18 -88 -14 -78 -12 -68C0 -86 4 -112 6 -146Z" fill="#ff9d1f" />
      <path className="flicker" style={{ animationDelay: '-.3s', animationDuration: '.7s' }} d="M2 -84C18 -58 32 -44 28 -16C24 6 12 10 0 10C-14 10 -28 4 -29 -18C-30 -36 -8 -50 2 -84Z" fill="#ffe08a" />
    </g>
    <path d="M-70 2L62 -14" stroke="#6b3413" strokeWidth="16" strokeLinecap="round" /><path d="M-62 -14L70 2" stroke="#8f4a1e" strokeWidth="16" strokeLinecap="round" />
    <path d="M-116 10H116L96 36H-96Z" fill="#d9480f" /><path d="M-96 36H96L82 60H-82Z" fill="#a8330a" /><path d="M-108 60H108V84H-108Z" fill="#c3142f" />
    <path d="M-116 10H116" stroke="#f2b63c" strokeWidth="7" strokeLinecap="round" /><path d="M-108 62H108" stroke="#f2b63c" strokeWidth="5" />
    {[-72, -36, 0, 36, 72].map((k) => <circle key={k} cx={k} cy="74" r="4" fill="#f2b63c" />)}
  </g>
)
