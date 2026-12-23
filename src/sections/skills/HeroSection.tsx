// ASSETS
import image from "@/assets/skills/meow.png"
import NextIcon from "@icons/tools/next-js/akar-icons--nextjs-fill.svg?react"
import ReactIcon from "@icons/tools/react/griddy-icons--react.svg?react"
import VueIcon from "@icons/tools/vue-js/carbon--logo-vue.svg?react"
import TailwindIcon from "@icons/tools/tailwind-css/bxl--tailwind-css.svg?react"
import PGSQLIcon from "@icons/tools/postgre-sql/akar-icons--postgresql-fill.svg?react"
import BlenderIcon from "@icons/tools/blender/bxl--blender.svg?react"
import PhotoshopIcon from "@icons/tools/photoshop/devicon-plain--photoshop.svg?react"
import DavinciIcon from "@icons/tools/davinci-resolve/thesvg--davinci-resolve.svg?react"
import HtmlIcon from "@icons/languages/html/flowbite--html-solid.svg?react"
import CssIcon from "@icons/languages/css/griddy-icons--css-3.svg?react"
import JsIcon from "@icons/languages/js/cib--js.svg?react"
import TsIcon from "@icons/languages/ts/akar-icons--typescript-fill.svg?react"
import LuaIcon from "@icons/languages/lua/cib--lua.svg?react"
import PythonIcon from "@icons/languages/python/akar-icons--python-fill.svg?react"

// COMPONENTS
import useClientVisibility from "@/hooks/useClientVisibility"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { animate, type AnimationParams } from "animejs"

const items : ReactNode[] = [
	<HtmlIcon />,
	<CssIcon />,
	<JsIcon />,
	<TsIcon />,
	<ReactIcon />,
	<TailwindIcon />,
	<PythonIcon />,
	<LuaIcon />,
	<NextIcon />,
	<VueIcon />,
	<PGSQLIcon />,
	<BlenderIcon />,
	<PhotoshopIcon />,
	<DavinciIcon />,
]

export default function HeroSection() {
	const rootRef = useRef<HTMLDivElement | null>(null)
	const circleRef = useRef<HTMLDivElement | null>(null)
	const itemRefs = useRef<HTMLDivElement[]>([])
	const ringAnim = useRef<ReturnType<typeof animate> | null>(null)
	const itemsAnim = useRef<ReturnType<typeof animate> | null>(null)
	const isVisible = useClientVisibility(rootRef)
	const [isPaused, setIsPaused] = useState<boolean>(false)

	useEffect(() => {
		if (!circleRef.current || itemRefs.current.length === 0) return

		const options: AnimationParams = {
			duration: 7200,
			ease: "linear",
			loop: true,
			autoplay: false,
		}

		ringAnim.current = animate(circleRef.current, { ...options, rotateZ: "360deg" })
		itemsAnim.current = animate(itemRefs.current, { ...options, rotateZ: "-360deg" })

		return () => {
			ringAnim.current?.revert()
			itemsAnim.current?.revert()
		}
	}, [])

	useEffect(() => {
		const shouldRun = isVisible && !isPaused

		if (shouldRun) {
			ringAnim.current?.play()
			itemsAnim.current?.play()
		} else {
			ringAnim.current?.pause()
			itemsAnim.current?.pause()
		}
	}, [isVisible, isPaused])

	return (
		<section ref={rootRef} className="p-4 xs:p-4 xsm:p-6 sm:p-8">
			<div className="relative pt-10 xs:pt-12 xsm:pt-15 sm:pt-20 lg:pt-22 overflow-hidden w-full lg:max-w-4xl">
			
				<img src={image} alt="" className="absolute bottom-0 left-0 w-full h-fit z-10 object-contain pointer-events-none" />

				<div className="absolute bottom-[-10%] left-0 w-full h-1/2 bg-root-bg z-9 rotate-z-[-8deg]" />

				<div className="absolute bottom-0 left-0 w-full h-fit translate-x-[10%]">
					<div
						ref={circleRef}
						className="relative w-full max-w-[78%] aspect-square rounded-full"
					>
						<div
							className="absolute top-0 left-0 w-full h-full rounded-full"
							onMouseEnter={() => setIsPaused(true)}
							onMouseLeave={() => setIsPaused(false)}
						/>

						{items.map((item, i) => {
							const angle = (i / items.length) * 2 * Math.PI - Math.PI / 2
							const x = 50 + 50 * Math.cos(angle)
							const y = 50 + 50 * Math.sin(angle)

							return (
								<div
									key={i}
									className="absolute -translate-x-1/2 -translate-y-1/2 w-8 xs:w-11 xsm:w-12 sm:w-16 lg:w-18 aspect-square"
									style={{ left: `${x}%`, top: `${y}%` }}
									ref={(el) => { if (el) itemRefs.current[i] = el }}
								>
									{item}
								</div>
							)
						})}
					</div>
				</div>

				<img src={image} alt="" className="opacity-0 pointer-events-none" aria-hidden />

				<div className="absolute bottom-0 left-0 w-full h-1/3 max-h-full bg-linear-to-t from-root-bg from-10% to-transparent z-20" />
			</div>
		</section>
	)
}