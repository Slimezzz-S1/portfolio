// DATA
import { underscoreData } from "@data/components"
import { rolesData } from "@data/sections"

// ASSETS
import profileImage from "@/assets/main-hero/main-hero-profile.png"

// COMPONENTS
import useClientVisibility from "@/hooks/useClientVisibility"
import SocialLinks from "@/components/SocialLink"
import Button from "@/components/Button"
import useTimers from "@/lib/useTimers"
import { useEffect, useState, useRef } from "react"
import { animate, stagger } from "animejs"


interface BlinkingCursorProps {
	isActive : boolean
	startBlank? : boolean
	isSwitchedManually? : boolean
	isSwitchedValue? : boolean
	cursorType? : string
}

interface UnderScoreProps {
	amount : number
	endLineAt : number
	isActive : boolean
}

interface RoleProps {
	isActive : boolean
	onBegin? : () => void
	onComplete? : () => void
}

const underscoreOptions = underscoreData
const rolesOptions = rolesData
const roles : string[] = rolesOptions.roles
const delayEachLetter : number = rolesOptions.delayEachLetter
const textHold : number = rolesOptions.holdDuration

export default function HeroSection() {
	const sectRef = useRef<HTMLDivElement | null>(null)
	const imageRef = useRef<HTMLDivElement | null>(null)
	const textRef = useRef<HTMLDivElement | null>(null)

	const isVisible = useClientVisibility(sectRef, { threshold : 0.1 })
	const [isVisibleOnce, setIsVisibleOnce] = useState< boolean >(false)
	const [isFinishedTransition, setIsFinishedTransition] = useState<boolean>(false)
	const [isActive, setIsActive] = useState< boolean >( false )

	const [isTextTransitioning, setIsTextTransitioning] = useState<boolean>(false)

	const onBeginText = () => {
		setIsTextTransitioning(true)
	}

	const onCompleteText = () => {
		setIsTextTransitioning(false)
	}

	useEffect(() => {
		if (isVisible) setIsVisibleOnce(true)
		
		if (isFinishedTransition) {
			setIsActive(isVisible)
		}

		return
	}, [isVisible])

	useEffect(() => {
		if (!isVisibleOnce || !sectRef.current || !imageRef.current || !textRef.current) return

		animate([textRef.current, imageRef.current], {
			x : (_, index) => {
				return [
					(index === 0 ? "-" : "") + "100vw",
					"0"
				]
			},
			duration : 1200,
			ease : "outExpo",
			onComplete : () => {
				setIsFinishedTransition(true)
			}
		})

		return
	}, [ isVisibleOnce ])

	useEffect(() => {
		setIsActive(isFinishedTransition)
	}, [isFinishedTransition])

	const onClickButton = () => {
		document.querySelector("#about")?.scrollIntoView({ behavior : "smooth", block : "center" })
	}

	return (
		<section ref={sectRef} className="p-4 xs:p-4 xsm:p-6 sm:p-8 flex flex-col-reverse lg:flex-row justify-around gap-4 lg:items-center min-h-[calc(100dvh-110px)]">
			<div style={{"transform" : "translateX(-100vw)"} as React.CSSProperties} ref={textRef} className="flex flex-col gap-2 lg:flex-1 lg:w-1/2">
				<p className="text-xl">
					Hi, I'm
				</p>

				<h2 className="relative text-4xl sm:text-5xl lg:text-7xl font-bold min-h-[2em] leading-[1em] whitespace-pre-wrap font-mono col-start-1">
					<Role isActive={isActive} onBegin={onBeginText} onComplete={onCompleteText} />

					<BlinkingCursor isActive={isActive} startBlank={true} isSwitchedManually={isTextTransitioning} isSwitchedValue={false} cursorType="_" />

					<span className="absolute top-0 left-0 w-full h-full opacity-25">
						<Underscores amount={11} endLineAt={5} isActive={isActive} />
					</span>
				</h2>

				<p className="col-start-1">
					Just a silly slime trying to enjoy life the human way.
				</p>

				<div className="flex flex-col gap-[inherit] items-center sm:grid grid-cols-2 grid-rows-1 sm:gap-18 lg:flex lg:gap-6 lg:items-start">
					<div className="sm:flex items-center justify-between hidden lg:justify-start lg:gap-4">
						<SocialLinks useDefaultWrapper={false} />
					</div>

					<Button text="Learn more" className="w-full lg:self-center" onClick={onClickButton} />
				</div>

			</div>

			<div style={{"transform" : "translateX(100vw)"} as React.CSSProperties} ref={imageRef} className="relative flex-1 h-1/2 min-h-80 flex items-center justify-center lg:justify-end">
				<img src={profileImage} alt="" className="absolute lg:static top-0 left-0 w-full h-full object-cover rounded-2xl lg:max-w-lg" />
			</div>
		</section>
	)
}

function Underscores({ amount, endLineAt, isActive } : UnderScoreProps) {
	const underscoreRefs = useRef<HTMLSpanElement[]>([])
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | false>(false)

	const clearTimeoutRef = () => {
		if (!timeoutRef.current) return

		clearTimeout(timeoutRef.current)

		return
	}
	
	useEffect(() => {
		if (!isActive || !underscoreRefs.current) {
			clearTimeoutRef()
			return
		}
		
		const duration = underscoreOptions.duration
		const staggerDelay = underscoreOptions.staggerDelay
		const hold = underscoreOptions.holdDuration
		
		const underScores = underscoreRefs.current
		
		const getDurationTotal = (twice : boolean = true, amountChar : number = underScores.length) => {
			return (duration + (amountChar * staggerDelay)) * (twice ? 2 : 1) + hold
		}

		const fadeIn = (onComplete? : () => any) => {
			animate(underScores, {
				opacity : [
					"1",
					"0"
				],
				delay : stagger(staggerDelay),
				duration : duration,
				onComplete : onComplete?.()
			})
		}

		const fadeOut = (onComplete? : () => any) => {
			animate(underScores, {
				opacity : [
					"0",
					"1"
				],
				delay : stagger(staggerDelay),
				duration : duration,
				onComplete : onComplete?.()
			})
		}
		
		const onActive = () => {
			fadeIn()

			const timeout = setTimeout(fadeOut, getDurationTotal(false))

			timeoutRef.current = timeout
		}
		
		onActive()
		
		const interval = setInterval(() => {
			onActive()
		}, getDurationTotal(true))
		
		return () => {
			clearInterval(interval)
		}
	}, [ isActive ])

	// console.log(underscoreRefs.current)

	return (
		<span>
			{Array.from({ length : amount }).map(( _, index ) => (
				<span key={index} ref={( element ) => { if (element) { underscoreRefs.current[index] = element } }}>
					{index == endLineAt ? "\n" : "_ "}
				</span>
			))}
		</span>
	)
}

function BlinkingCursor({isActive, startBlank = false, isSwitchedManually = false, isSwitchedValue = true, cursorType = "_"} : BlinkingCursorProps) {
	const [isSwitched, setIsSwitched] = useState<boolean>(startBlank ? true : false)

	useEffect(() => {
		if (isSwitchedManually) {
			setIsSwitched(isSwitchedValue)

			return
		}

		if (!isActive) return

		const switchState = () => {
			setIsSwitched(( previous ) => {
				return !previous
			})
		}

		switchState()

		const interval = setInterval(() => {
			switchState()
		}, 700)

		return () => {
			clearInterval(interval)
		}
	}, [ isActive, isSwitchedManually ])

	return (
		<span style={{"--color" : isSwitched ? "transparent" : "var(--root-foreground)"} as React.CSSProperties} className="text-(--color)">
			{cursorType}
		</span>
	)
}

function Role({ isActive, onBegin, onComplete } : RoleProps) {
	const indexRef = useRef<number>(0)
	const [displayText, setDisplayText] = useState<string>(roles[0])

	const [addTimer, clearTimers] = useTimers()

	const removeText = (text: string, startDelay: number = 0): number => {
		for (let i = text.length; i >= 0; i--) {
			const t = setTimeout(() => {

				setDisplayText(text.slice(0, i))

			}, startDelay + delayEachLetter * (text.length - i))

			addTimer(t)
		}

		return delayEachLetter * text.length
	}

  const addText = (text: string, startDelay: number = 0): number => {
		for (let i = 0; i <= text.length; i++) {
			const t = setTimeout(() => {

				setDisplayText(text.slice(0, i))

			}, startDelay + delayEachLetter * i)

			addTimer(t)
		}

		return delayEachLetter * text.length
	}

	useEffect(() => {
		if (!isActive) {
			clearTimers()

			return
		}

		const runCycle = () => {
			const current = roles[indexRef.current]
			const nextIndex = (indexRef.current + 1) % roles.length
			const next = roles[nextIndex]

			// START =====
			// REMOVE TEXT
			const removeDuration = removeText(current)

			// HOLD
			const gap = delayEachLetter

			// ADD TEXT
			const addDuration = addText(next, removeDuration + gap)

			const totalCycleDuration = removeDuration + gap + addDuration + textHold

			onBegin?.()

			// COMPLETE =====
			const onCompleteTimeout = setTimeout(() => {
				onComplete?.()

			}, totalCycleDuration - textHold)

			addTimer(onCompleteTimeout)

			// LOOP =====
			const nextTimeout = setTimeout(() => {
				indexRef.current = nextIndex

				runCycle()
			}, totalCycleDuration)

			addTimer(nextTimeout)
		}

		runCycle()

		return () => {
			clearTimers()

			return
		}
	}, [ isActive ])

	return (
		<span className="notranslate" translate="no">
			{displayText}
		</span>
	)
}