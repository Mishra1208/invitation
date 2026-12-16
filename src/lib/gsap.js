import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

export const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
// Lenis already smooths the wheel, so only touch screens need extra easing.
export const smooth = window.matchMedia('(pointer: coarse)').matches ? 0.35 : true
export { gsap, ScrollTrigger, useGSAP }
