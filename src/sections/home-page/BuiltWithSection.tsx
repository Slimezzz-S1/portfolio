// ASSETS
import zylHoldingImage from "@/assets/built-with/zyl-holding.png"
import ReactIcon from "@icons/tools/react/griddy-icons--react.svg?react"

// COMPONENTS
import useIntersectionObserver from "@/hooks/useIntersectionObserver"
import { useEffect, useRef, useState } from "react"
import { animate } from "animejs"

interface BuiltWithStackProps {
	name : string
	href : string
}

const builtWithData = [
	{
		name : "React",
		href : "https://react.dev"
	},
	{
		name : "TypeScript",
		href : "https://www.typescriptlang.org/"
	},
	{
		name : "Tailwind",
		href : "https://tailwindcss.com/"
	},
	{
		name : "Anime.js",
		href : "https://animejs.com/"
	}
] as const satisfies BuiltWithStackProps[]

export default function BuiltWithSection() {
	const sectRef = useRef<HTMLDivElement | null>(null)
	const titleRef = useRef<HTMLDivElement | null>(null)
	const mainRef = useRef<HTMLDivElement | null>(null)
	const isOnScreen = useIntersectionObserver(sectRef, {threshold : 0.4})
	const [isShownOnce, setIsShownOnce] = useState<boolean>(false)

	useEffect(() => {
		if (isOnScreen) setIsShownOnce(true)

		return
	}, [isOnScreen])

	useEffect(() => {
		if (!isShownOnce || !titleRef.current || !mainRef.current) return

		animate([titleRef.current!, mainRef.current!], {
			x : (_, i) => [i == 0 ? "-100vw" : "100vw", "0"],
			duration : 1200,
			ease : "outExpo"
		})

		return
	}, [isShownOnce])

	return (
		<section ref={sectRef} className="relative py-8 xsm:px-4 sm:px-8 px-0 flex flex-col lg:flex-row-reverse">
			<div style={{"transform" : "translateX(-100vw)"} as React.CSSProperties} ref={titleRef} className="flex flex-col gap-2 items-center justify-center w-full">
				<div className="w-fit mx-auto">
					<h1 className="text-5xl sm:text-8xl md:text-9xl lg:text-8xl font-black text-center w-full whitespace-nowrap">
						Built With
					</h1>

					<div className="font-mono flex justify-between w-full">
						{builtWithData.flatMap((item, i) => i === 0 ? [item] : [{ name : "+", href : "" }, item]).map((item, index) => {
							if (item.href.length > 0) {
								return (
									<a
										style={{"--opacity-small" : item.name as string === "+" ? "0" : "100"} as React.CSSProperties}
										key={index}
										href={item.href}
										className="relative opacity-(--opacity-small) sm:opacity-100 pb-1
											after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-root-fg after:transition-all
											hover:after:left-0 hover:after:right-0 focus-visible:after:left-0 focus-visible:after:right-0"
									>
										{item.name}
									</a>
								)
							} else {
								return (
									<p style={{"--opacity-small" : item.name as string === "+" ? "0" : "100"} as React.CSSProperties} key={index} className="opacity-(--opacity-small) sm:opacity-100">
										{item.name}
									</p>
								)
							}
						})}
					</div>
				</div>
			</div>

			<div style={{"transform" : "translateX(100vw)"} as React.CSSProperties} ref={mainRef} className="relative w-full">
				<div className="relative">
					<img src={zylHoldingImage} alt="" className="w-full object-top object-cover h-160 lg:h-120" />

					<ReactIcon className="text-[#00c8ff] drop-shadow-[0px_0px_15px_#7be2ff,0px_0px_35px_#00f] absolute top-30 left-[1%] w-[40%] aspect-square z-10 animate-spin-icon" />

					<div className="absolute bottom-0 left-0 w-full h-[30%] bg-linear-to-t from-10% from-root-bg to-none z-20" />
				</div>
			</div>

			<div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,var(--color-root-bg),transparent_20%,transparent_80%,var(--color-root-bg))] pointer-events-none sm:hidden" />
		</section>
	)
}
