import { scallop } from '../lib/geometry'
import { Agni } from './Scenes'
import { Flower, Garland } from './Flora'

const G = '#e9b13a', dots = (pts, r, c) => pts.map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r={r} fill={c} />)

// Crossed legs under the coat.
const GroomLap = () => (
  <g>
    <path d="M36 566C26 516 92 470 150 462H222C292 470 356 514 344 566C260 592 120 592 36 566Z" fill="#f3e2c2" /><path d="M222 462C292 470 356 514 344 566C310 577 270 583 230 585C262 548 258 500 222 462Z" fill="#dcc190" />
    <path d="M96 452C92 500 96 540 112 584C160 592 220 592 262 583C276 540 276 500 270 452C214 466 150 466 96 452Z" fill="#fff5e0" /><path d="M270 452C276 500 276 540 262 583C248 586 234 587 220 588C236 540 240 500 236 460Z" fill="#ecd9b2" /><path d="M112 584C160 592 220 592 262 583L267 566C214 575 158 575 107 566Z" fill={G} />
    {[[136, 500], [160, 536], [206, 498], [228, 534]].map(([x, y]) => <path key={x} transform={`translate(${x} ${y})`} d="M0 -9C6 -4 6 4 0 9C-6 4 -6 -4 0 -9Z" fill="#e6c98e" />)}
    <path d="M300 560C322 548 344 552 352 566C344 580 318 582 300 576Z" fill="#8c0c2a" /><path d="M302 576C320 581 342 580 352 567" stroke={G} strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
)

// Lehenga spread on the floor, veil pooling behind.
const BrideLap = () => (
  <g>
    <path d="M388 146C446 140 458 190 456 236C466 340 516 440 590 556C560 586 470 590 420 578L410 300Z" fill="#c3243f" /><path d="M590 556C560 586 470 590 420 578L422 562C474 572 548 568 580 541Z" fill={G} />
    <path d="M350 430C318 462 238 504 234 562C320 594 480 594 552 560C548 508 470 462 432 430Z" fill="#c3142f" />
    <path d="M366 440C346 490 320 540 314 579C330 582 346 584 362 584C364 530 372 480 380 440ZM406 440C424 490 450 540 460 582C476 580 490 577 504 574C488 524 450 470 418 440Z" fill="#a00f27" />
    <path d="M234 562C320 594 480 594 552 560L549 534C474 566 324 568 238 537Z" fill={G} /><path d="M240 550C326 581 472 580 549 548" stroke="#8c0c2a" strokeWidth="8" strokeDasharray="1 16" strokeLinecap="round" fill="none" />
    {[[338, 486], [392, 480], [436, 492], [286, 524], [344, 536], [394, 528], [430, 544], [490, 526]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><path d={scallop(9, 6)} fill={G} /><circle r="3.500" fill="#8c0c2a" /></g>)}
  </g>
)

const Groom = ({ seated }) => (
  <g>
    {!seated && <>{/* churidar and mojari */}
    <path d="M122 660H176L172 842H130ZM190 660H246L236 842H194Z" fill="#f3e2c2" /><path d="M160 660H176L172 842H160C164 780 164 720 160 660ZM228 660H246L236 842H222C230 780 232 720 228 660Z" fill="#dcc190" />
    <path d="M124 838H174C180 852 190 858 204 856C206 866 196 872 182 872H126C118 862 118 848 124 838ZM190 838H238C244 852 256 858 270 854C272 866 262 872 246 872H192C186 862 186 848 190 838Z" fill="#8c0c2a" /><path d="M126 866H196M192 866H262" stroke={G} strokeWidth="4" strokeLinecap="round" />
    </>}
    {/* neck and back arm */}
    <path d="M160 140H206V206H160Z" fill="#c07f56" /><path d="M160 150C172 172 192 176 206 168V186H160Z" fill="#a4663f" />
    {/* sherwani */}
    <g clipPath={seated ? 'url(#lap)' : undefined}>
    <path d="M152 188C118 196 98 212 94 254C90 340 96 420 92 500C88 580 88 650 94 716C150 730 222 730 276 716C284 640 278 560 272 490C268 420 280 340 274 254C270 212 250 196 216 188C200 202 170 202 152 188Z" fill="#fff5e0" />
    <path d="M216 188C250 196 270 212 274 254C280 340 268 420 272 490C278 560 284 640 276 716C262 720 248 722 234 723C246 600 236 470 246 360C250 290 240 220 206 196Z" fill="#ecd9b2" />
    <path d="M154 184C168 202 198 202 214 184L218 196C204 216 166 216 150 196Z" fill="#fbe7c0" stroke={G} strokeWidth="3" />
    <path d="M184 208V724" stroke="#d8b878" strokeWidth="2.500" />{dots([[184, 236], [184, 270], [184, 304], [184, 338], [184, 372], [184, 470], [184, 504]], 4.5, G)}
    <path d="M94 716C150 730 222 730 276 716L277 698C222 712 150 712 93 698Z" fill={G} />
    {[[126, 560], [150, 600], [214, 560], [240, 610], [128, 650], [218, 660], [154, 530], [248, 530]].map(([x, y]) => <path key={x + '-' + y} transform={`translate(${x} ${y})`} d="M0 -9C6 -4 6 4 0 9C-6 4 -6 -4 0 -9Z" fill="#e6c98e" />)}
    </g>
    {seated && <GroomLap />}
    {/* pearl strings */}
    <path d="M156 206C160 262 208 262 212 206M150 208C154 292 214 292 218 208" fill="none" stroke="#f7ecd2" strokeWidth="6" strokeDasharray="0.1 7" strokeLinecap="round" /><path d="M156 206C160 262 208 262 212 206" fill="none" stroke="#d8b878" strokeWidth="1" />
    {/* maroon shawl down one side */}
    {seated ? <><path d="M152 190C128 196 110 206 104 222C96 330 104 430 92 560H146C158 450 148 340 166 204Z" fill="#8c0c2a" /><path d="M140 194C128 198 120 204 116 214C112 340 118 450 106 560H122C134 450 124 340 140 194Z" fill="#6d0820" /><path d="M92 560H146L148 541H94Z" fill={G} />{[96, 107, 118, 130, 141].map((x) => <path key={x} d={`M${x} 560V578`} stroke="#8c0c2a" strokeWidth="5" strokeLinecap="round" />)}</> : <><path d="M152 190C128 196 110 206 104 222C96 330 106 450 96 566L104 664H154C164 520 148 360 166 204Z" fill="#8c0c2a" /><path d="M140 194C128 198 120 204 116 214C112 340 124 480 112 664H128C142 500 124 340 140 194Z" fill="#6d0820" /><path d="M104 664H154L155 644H102Z" fill={G} />{[108, 120, 132, 144, 152].map((x) => <path key={x} d={`M${x} 664V684`} stroke="#8c0c2a" strokeWidth="5" strokeLinecap="round" />)}</>}
    {/* near arm, hand reaching to hers */}
    <path d="M252 214C284 224 290 268 288 318C288 350 294 378 312 404L286 428C258 402 246 364 246 322Z" fill="#fff5e0" /><path d="M276 236C290 262 288 300 288 318C288 350 294 378 312 404L298 417C274 384 268 350 270 312Z" fill="#ecd9b2" /><path d="M284 424L310 400L318 408L290 434Z" fill={G} />
    {seated && <><path d="M286 424C296 440 318 446 342 442C352 440 352 432 342 430L326 428C334 424 334 416 324 416L308 410Z" fill="#d39a70" /><path d="M310 436L338 437" stroke="#b87b52" strokeWidth="2" strokeLinecap="round" /></>}
    {/* head */}
    <path d="M150 96C150 58 218 54 224 96C227 108 224 116 228 126C226 132 222 132 222 138C222 158 212 170 192 170C166 168 150 140 150 96Z" fill="#d39a70" /><path d="M150 96C150 140 166 168 192 170C174 154 168 130 168 100Z" fill="#b87b52" />
    <path d="M152 116C154 150 170 172 194 172C208 172 220 162 222 144C212 152 200 150 190 146C176 140 170 128 170 108Z" fill="#3a1a16" /><ellipse cx="163" cy="120" rx="8" ry="12" fill="#d39a70" />
    {/* safa */}
    <path d="M146 84C132 120 128 160 122 214C136 222 148 216 154 204C152 170 156 132 164 104Z" fill="#b80d4c" /><path d="M140 100C128 36 176 10 206 18C240 26 246 62 232 94C204 78 170 84 140 100Z" fill="#d3145a" /><path d="M140 100C136 80 150 58 180 46C206 36 230 40 239 56C241 70 238 82 232 94C204 78 170 84 140 100Z" fill="#e33b7a" />
    <path d="M144 92C160 66 200 52 238 66M140 76C156 48 192 34 230 44M152 46C168 30 190 22 210 24" stroke="#a50f4c" strokeWidth="3.500" fill="none" strokeLinecap="round" />
    <path d="M214 44C206 18 218 -10 236 -18C246 -4 238 24 226 44Z" fill="#fff4dc" /><path d="M236 -18C246 -4 238 24 226 44L220 44C232 24 238 2 236 -18Z" fill="#f0d49a" />
    <path d={scallop(12, 8)} transform="translate(218 54)" fill={G} /><circle cx="218" cy="54" r="5.500" fill="#0c6a70" /><path d="M214 62C196 80 168 82 148 80M212 66C196 92 170 92 146 88" fill="none" stroke="#fff4dc" strokeWidth="4.500" strokeDasharray="0.1 6" strokeLinecap="round" />
  </g>
)

const Bride = ({ seated }) => (
  <g>
    {seated ? <BrideLap /> : <>
    {/* veil falling behind */}
    <path d="M388 146C446 140 458 190 456 236C462 330 500 440 528 590C540 680 548 770 544 842C500 856 470 850 452 842L410 300Z" fill="#e2405f" /><path d="M456 236C462 330 500 440 528 590C540 680 548 770 544 842C534 846 526 848 518 849C522 700 486 480 446 300Z" fill="#c3243f" /><path d="M544 842C500 856 470 850 452 842L451 826C474 836 504 840 545 826Z" fill={G} />
    {/* lehenga */}
    <path d="M350 432C340 540 296 700 268 846C340 876 452 878 520 846C498 700 452 540 432 432Z" fill="#c3142f" />
    <path d="M372 440C366 560 342 720 330 864C344 867 356 868 368 869C376 720 384 560 384 440ZM408 440C424 560 452 720 462 862C474 860 486 857 496 854C478 700 440 560 420 440Z" fill="#a00f27" />
    <path d="M268 846C340 876 452 878 520 846L515 816C450 846 342 844 275 816Z" fill={G} /><path d="M272 830C342 860 450 862 518 830" stroke="#8c0c2a" strokeWidth="9" strokeDasharray="1 17" strokeLinecap="round" fill="none" /><path d="M282 796C346 824 446 826 510 796" stroke={G} strokeWidth="4" fill="none" />
    {[[352, 560], [400, 590], [440, 570], [336, 650], [386, 690], [430, 660], [466, 680], [316, 740], [358, 762], [410, 766], [456, 752], [396, 520], [488, 762]].map(([x, y]) => <g key={x + 'k' + y} transform={`translate(${x} ${y})`}><path d={scallop(9, 6)} fill={G} /><circle r="3.500" fill="#8c0c2a" /></g>)}
    </>}
    {/* waist and blouse */}
    <path d="M352 392H430L434 438C406 448 376 448 348 438Z" fill="#d39a70" /><path d="M346 430C376 444 406 444 436 430L438 448C408 460 376 460 344 448Z" fill={G} />
    <path d="M362 280C344 286 336 300 338 326C340 356 346 380 350 400C376 408 406 408 432 400C438 372 446 340 444 312C442 292 432 284 414 280C402 296 376 296 362 280Z" fill="#b30d2f" />{dots([[356, 320], [372, 340], [392, 330], [412, 342], [428, 322], [360, 362], [380, 372], [402, 366], [422, 372]], 3, G)}<path d="M349 392C376 401 406 401 433 392L432 403C406 411 376 411 351 403Z" fill={G} />
    {/* neck */}
    <path d="M372 236H410V284C398 298 384 298 372 284Z" fill="#c98a5f" /><path d="M372 250C386 264 400 262 410 254V270H372Z" fill="#ac6f47" /><path d="M364 280C376 312 404 312 416 280" fill="none" stroke={G} strokeWidth="10" /><path d="M364 280C376 312 404 312 416 280" fill="none" stroke="#0c6a70" strokeWidth="4" strokeDasharray="0.1 10" strokeLinecap="round" /><path d="M390 306L396 318L390 330L384 318Z" fill={G} />
    {/* head, turned to him */}
    <path d="M420 178C420 148 364 144 356 182C353 194 357 202 352 212C354 218 358 218 358 224C360 244 370 254 386 254C410 252 422 220 420 178Z" fill="#dba57b" /><path d="M420 178C422 220 410 252 386 254C400 238 404 210 402 184Z" fill="#c98a5f" />
    <path d="M356 188C350 146 392 130 418 150C440 168 438 214 426 246C416 250 410 240 412 226C414 206 408 190 396 176C380 172 366 178 356 188Z" fill="#2c1214" /><path d="M374 152C368 162 364 172 363 182" stroke={G} strokeWidth="3" fill="none" /><circle cx="363" cy="187" r="5" fill={G} /><circle cx="363" cy="187" r="2" fill="#c3142f" /><circle cx="352" cy="197" r="0" />
    <circle cx="407" cy="226" r="6" fill={G} /><path d="M400 232H414L411 246Q407 250 403 246Z" fill={G} /><circle cx="357" cy="224" r="6" fill="none" stroke={G} strokeWidth="2" /><path d="M362 222C374 226 390 226 404 220" stroke={G} strokeWidth="1.500" fill="none" />
    {seated ? <>
      <path d="M370 146C396 118 452 130 456 190C460 236 452 270 462 320C474 400 482 470 506 540C486 556 456 562 436 558C444 500 440 460 434 410C436 350 430 300 432 250C440 200 428 150 370 146Z" fill="#e2405f" /><path d="M446 200C450 260 444 300 452 360C456 430 464 490 474 546" stroke="#c3243f" strokeWidth="3" fill="none" strokeLinecap="round" />
      {[[G, 7], ['#8c0c2a', 2.5, '0.1 9']].map(([c, w, d]) => <path key={c} d="M370 146C428 150 440 200 432 250C430 300 436 350 434 410C440 460 444 500 436 558" fill="none" stroke={c} strokeWidth={w} strokeDasharray={d} strokeLinecap="round" />)}
    </> : <>
    {/* veil over the hair and across the shoulder */}
    <path d="M370 146C396 118 452 130 456 190C460 236 452 270 462 320C472 400 468 470 440 560C430 600 420 640 418 690C396 694 380 690 366 682C382 590 424 500 432 410C436 350 430 300 432 250C440 200 428 150 370 146Z" fill="#e2405f" /><path d="M370 146C428 150 440 200 432 250C430 300 436 350 432 410C424 500 382 590 366 682" fill="none" stroke={G} strokeWidth="7" /><path d="M370 146C428 150 440 200 432 250C430 300 436 350 432 410C424 500 382 590 366 682" fill="none" stroke="#8c0c2a" strokeWidth="2.500" strokeDasharray="0.1 9" strokeLinecap="round" /><path d="M366 682C380 690 396 694 418 690L420 674C400 678 384 674 370 666Z" fill={G} />
    <path d="M446 200C450 260 444 300 452 360C456 430 446 490 424 560M440 420C434 490 408 560 394 640" stroke="#c3243f" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>}
    {/* arms */}
    <path d="M440 300C462 330 464 376 452 408C436 436 384 444 336 440L334 418C376 418 412 408 422 388C428 364 424 336 420 318Z" fill="#dba57b" /><path d="M444 296C460 312 466 342 464 366L424 362C426 342 422 326 416 312Z" fill="#b30d2f" /><path d="M464 366L424 362L423 372L463 377Z" fill={G} />
    <path d="M344 300C330 322 324 356 318 412L344 416C350 376 356 350 358 330Z" fill="#dba57b" /><path d="M346 292C334 306 326 330 324 354L354 360C358 342 362 322 362 310Z" fill="#b30d2f" /><path d="M324 354L354 360L352 370L323 364Z" fill={G} />
    {[[372, 424], [382, 423], [392, 421], [402, 418]].map(([x, y], i) => <path key={x} d={`M${x} ${y - 8}V${y + 15}`} stroke={i % 2 ? G : '#c3142f'} strokeWidth="7" strokeLinecap="round" />)}
    {seated ? <><path d="M346 408C330 404 312 412 300 424C292 432 296 442 308 442C324 444 340 440 348 436Z" fill="#dba57b" /><path d="M300 428L318 424M302 436L320 433" stroke="#b87b52" strokeWidth="2" strokeLinecap="round" /><circle cx="336" cy="421" r="5" fill="#a8330a" /></> : <>
    {/* joined hands */}
    <path d="M296 424C302 410 318 402 332 408C344 412 350 426 344 438C334 450 312 450 300 440Z" fill="#d39a70" /><path d="M318 412C330 402 346 412 350 424C350 440 336 448 322 444C312 440 310 420 318 412Z" fill="#dba57b" /><path d="M322 420C330 418 338 420 344 426M320 429C328 427 336 429 342 434" stroke="#b87b52" strokeWidth="2" fill="none" strokeLinecap="round" /><circle cx="334" cy="413" r="4" fill="#a8330a" />
    </>}
  </g>
)

// Dulhan and Dulha standing hand in hand.
export const Standing = (p) => (
  <svg viewBox="80 -24 474 904" aria-hidden="true" {...p}>
    <ellipse cx="300" cy="866" rx="230" ry="12" fill="#b0703c" opacity=".22" />
    <Bride /><Groom />
  </svg>
)

// Seated together at the sacred fire, gathbandhan tied, making the offering.
export const Seated = (p) => (
  <svg viewBox="14 -24 904 640" overflow="visible" aria-hidden="true" {...p}>
    <defs><clipPath id="lap"><path d="M0 -50H400V520H0Z" /></clipPath><radialGradient id="warm"><stop offset="0" stopColor="#ffb84d" stopOpacity=".75" /><stop offset=".45" stopColor="#ff8a1f" stopOpacity=".28" /><stop offset="1" stopColor="#ff8a1f" stopOpacity="0" /></radialGradient></defs>
    <circle className="glow" cx="466" cy="420" r="330" fill="url(#warm)" />
    {[[188, 190], [722, 196]].map(([x, r]) => <g key={x}><ellipse cx={x} cy="580" rx={r} ry="24" fill="#5c0718" /><ellipse cx={x} cy="574" rx={r} ry="22" fill="#d3145a" /><ellipse cx={x} cy="574" rx={r - 14} ry="16" fill="none" stroke={G} strokeWidth="4" strokeDasharray="0.1 11" strokeLinecap="round" /></g>)}
    <Groom seated /><g transform="translate(326 0)"><Bride seated /></g>
    <g fill="none"><Garland from={[128, 206]} to={[232, 206]} sag={150} s={25} kinds={['rose', 'white', 'yellow']} /><Garland from={[682, 292]} to={[754, 292]} sag={96} s={20} kinds={['white', 'rose', 'yellow']} /></g>
    <Agni x={466} y={502} s={0.9} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} className="spark" cx={426 + ((i * 37) % 82)} cy={380 + ((i * 23) % 50)} r={2.5 + (i % 3)} fill={i % 2 ? '#ffd43b' : '#ff9d1f'} style={{ '--dx': `${((i * 53) % 90) - 45}px`, animationDelay: `${-(i * 0.47) % 4}s`, animationDuration: `${2.8 + (i % 4) * 0.5}s` }} />)}
    {[364, 568].map((x) => <Flower key={x} x={x} y={574} s={34} kind="yellow" />)}
    {/* gathbandhan: his shawl knotted to her veil */}
    <g fill="none" strokeLinecap="round"><path d="M118 566C150 612 360 616 462 596C570 616 800 620 868 572" stroke="#e2405f" strokeWidth="17" /><path d="M118 571C150 617 360 621 462 601C570 621 800 625 868 577" stroke="#a50f3c" strokeWidth="5" /><path d="M118 566C150 612 360 616 462 596C570 616 800 620 868 572" stroke={G} strokeWidth="3" strokeDasharray="12 9" /></g>
    <path d="M462 598C440 574 418 582 424 598C428 612 448 610 462 598C476 610 498 612 502 598C506 582 484 574 462 598Z" fill="#e2405f" /><path d="M462 600L444 630H458L464 606L474 630H488Z" fill="#c3243f" /><circle cx="463" cy="598" r="11" fill={G} />
  </svg>
)
