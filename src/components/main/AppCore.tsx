
// ASSETS
import Logo from "@icons/favicon.svg?react"

// COMPONENTS
import usePage from "@/lib/usePage"
import AppNav from "@/components/main/PageNav"
import React, { useEffect, useState, useRef } from "react"
import { useLocation, useNavigate } from "react-router"
import { PageHeaderNav } from "@mainComponents/PageNav"
import { createPortal } from "react-dom"
import { Outlet } from "react-router"
import { animate } from "animejs"
import { Suspense } from "react"
import type { BaseComponentProps } from "@/lib/BaseComponentProps"
import { twMerge } from "tailwind-merge"

interface AppBurgerProps extends BaseComponentProps {
	onAction? : (e? : React.MouseEvent | React.KeyboardEvent) => void
    isToggled? : boolean
}

interface AppSidebarProps {
	posY : number
	isDetached : boolean
	onNavClick? : (e : React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
	onCloseClick? : (e : React.MouseEvent<HTMLDivElement, MouseEvent>) => void
	isToggled? : boolean
	onTransition? : (isTransitioning : boolean) => void
}


export function AppLayout() {
    const page = usePage()

    return (
        <>
        {page?.name && (
            <title>
                {page.name}
            </title>
        )}
        {page?.description && (
            <meta name="description" content={page.description} />
        )}
        <AppHeader />
        
        <main className="flex min-h-[calc(100vh-170px)]">
            <Suspense fallback={null}>
                <Outlet />
            </Suspense>
        </main>

        <AppFooter />
        </>
    )
}

function WorkInProgressBadge() {
	return (
		<button className="group relative rounded-lg overflow-hidden hidden xsm:flex items-center justify-center xsm:w-24 w-26 z-1 bg-root-fg hover:bg-root-bg text-root-bg hover:text-root-fg border-2 border-root-fg transition-colors" tabIndex={0}>
			<p className="text-center text-lg transition-colors">
				WIP
			</p>
		</button>
	)
}

export function AppHeader() {
	const [isDetached, setIsDetached] = useState<boolean>(false)
	const [currentEmptyHeight, setCurrentEmptyHeight] = useState<number>(0)
	const rootRef = useRef<HTMLDivElement | null>(null)
	const spacerRef = useRef<HTMLDivElement | null>(null)
	const [isSidebarToggled, setIsSidebarToggled] = useState<boolean>(false)
	const [isSidebarToggledOnce, setIsSidebarToggledOnce] = useState<boolean>(false)
	const [isBurgerUnclickable, setIsBurgerUnclickable] = useState<boolean>(false)

	useEffect(() => {
		if (isSidebarToggled || !spacerRef.current) {
			setIsSidebarToggledOnce(true)

			return
		}
	
		const observer = new IntersectionObserver(
			([entry]) => setIsDetached(!entry.isIntersecting),
			{
				threshold: 0
			}
		)
	
		observer.observe(spacerRef.current)
	
		return () => observer.disconnect()
	}, [isSidebarToggled])

	useEffect(() => {
		if (!rootRef.current) return
		
		setCurrentEmptyHeight(rootRef.current.getBoundingClientRect().height)
	}, [])

	const handleSideBarCloseClick = () => {
		setIsSidebarToggled(false)
	}

	const handleUnclickable = (isTransitioning : boolean) => {
		setIsBurgerUnclickable(isTransitioning && !isSidebarToggled)
	}

	const handleBurgerClick = () => {
		setIsSidebarToggled(prev => !prev)
	}

	return (
		<>
        <div ref={spacerRef} style={{"--height" : currentEmptyHeight + "px"} as React.CSSProperties} className="h-(--height)" />

        <div ref={rootRef} className={"fixed top-0 left-0 z-100 w-full transition-[padding] ease-[cubic-bezier(0.66, 0, 0.34, 1)] duration-300 " + (isDetached ? "p-4 xs:p-4 xsm:p-6 sm:p-8 pb-0" : "p-0")}>
            <header className={"relative px-4 py-3 flex justify-between transition-all mx-auto max-w-full overflow-hidden backdrop-blur-lg ease-[inherit] duration-[inherit] " + (isDetached ? "rounded-2xl bg-header/0 w-hd py-4" : "bg-header/50 w-full")}>
				<div className={"absolute top-0 left-0 w-full h-full border-rainbow-radial bg-transparent rounded-[inherit] transition-opacity " + (isDetached ? "opacity-100" : "opacity-5")} />

                <HeaderLogo tabIndex={0} className="z-10" />

                <div className="absolute top-0 left-0 w-full h-full p-[inherit] hidden lg:flex justify-center pointer-events-none">
                	<PageHeaderNav className="pointer-events-auto" />
				</div>

				<div className="flex gap-4">
					<WorkInProgressBadge />

					<AppBurger className={"lg:hidden " + (isBurgerUnclickable && "pointer-events-none")} onAction={handleBurgerClick} tabIndex={0} />
				</div>

            </header>
        </div>

        {isSidebarToggledOnce && (
            <AppSidebar posY={rootRef.current?.getBoundingClientRect().height ?? 0} onCloseClick={handleSideBarCloseClick} onNavClick={() => setIsSidebarToggled(!isSidebarToggled)} isToggled={isSidebarToggled} isDetached={isDetached} onTransition={handleUnclickable} />
        )}
		</>
	)
}

interface HeaderLogoProps extends BaseComponentProps {}

function HeaderLogo({ onClick, className, onKeyDown, ...rest } : HeaderLogoProps) {
	const { key } = useLocation()
	const navigate = useNavigate()

	const handleAction = () => {

		if (key !== "default") navigate({ pathname : "/" }, { replace : true })
		else navigate({ pathname : "/" }, { replace : true })		
	}

    const handleClick = (e : React.MouseEvent<HTMLDivElement, MouseEvent>) => {
		onClick?.(e)

		handleAction()
    }

	const handleKeyDown = (e : React.KeyboardEvent<HTMLDivElement>) => {
		onKeyDown?.(e)

		if (e.key === "Enter") {
			handleAction()
		}
	}

	return (
		<div className={twMerge("flex items-center text-root-fg gap-2 cursor-pointer", className)} onClick={handleClick} onKeyDown={handleKeyDown} {...rest}>
			<Logo className="w-11 h-11 aspect-square" />

			<h1 className="font-black text-4xl">
				Portfolio
			</h1>
		</div>
	)
}

export function AppFooter() {
    return (
        <footer className="bg-root-bg border-t-2 border-dashed p-8 w-full">
            &copy;2026 SlimeZZZ        
        </footer>
    )
}

export function AppSidebar({ posY, onNavClick, onCloseClick, isToggled, isDetached, onTransition } : AppSidebarProps) {
	const sidebarRef = useRef<HTMLDivElement>(null)
	const [isHidden, setIsHidden] = useState<boolean>(true)
	const [isTransitioning, setIsTransitioning] = useState<boolean>(false)

	useEffect(() => {
		if (!sidebarRef.current) return

		if (isToggled) {
			// setIsHidden(true)
			animate(sidebarRef.current, {
				x : ["100%", "0"],
				duration : 400,
				ease : "outExpo",
				onBegin : () => {
					setIsHidden(false)
					setIsTransitioning(true)
				},
				onComplete : () => setIsTransitioning(false)
			})
		} else {
			animate(sidebarRef.current, {
				x : ["0", "100%"],
				duration : 400,
				ease : "outExpo",
				onBegin : () => setIsTransitioning(true),
				onComplete : () => {
					setIsHidden(true)
					setIsTransitioning(false)
				}
			})
		}

		return
	}, [isToggled])

	useEffect(() => {
		onTransition?.(isTransitioning)
	}, [isTransitioning])

	const handlecClickClose = (e : React.MouseEvent<HTMLDivElement, MouseEvent>) => {
		onCloseClick?.(e)
	}

	return createPortal(
		<aside ref={sidebarRef} style={{ "--y" : (posY ?? "0") + "px", "opacity" : isHidden ? "0" : "1"} as React.CSSProperties} className={"fixed top-0 right-0 w-4/5 md:w-1/2 lg:w-fit lg:min-w-96 h-screen z-100 bg-root-bg md:border-l-3 flex flex-col justify-between p-4 opacity-(--opacity) " + (isTransitioning || isHidden && "pointer-events-none")}>
			<div className={"flex justify-end " + (isDetached ? "p-4 xs:p-4 xsm:p-6 sm:p-8 pb-0" : "p-0")}>
				<AppBurger onClick={handlecClickClose} isToggled={true} />
			</div>
			
			<AppNav onClick={onNavClick} />

			<div className="flex justify-between items-center border-t-2  py-2">
				<h2 className="text-2xl font-bold">
					SlimeZZZ
				</h2>

				<h2 className="text-2xl font-bold">
					2026
				</h2>
			</div>
		</aside>,
		document.querySelector("#root")!
	)
}


export function AppBurger({ onClick, onKeyDown, isToggled, style, className, onAction, ...rest } : AppBurgerProps) {
    const handleClick = (e : React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        onClick?.(e)
		
		onAction?.(e)
    }

	const handleKeyDown = (e : React.KeyboardEvent<HTMLDivElement>) => {
		onKeyDown?.(e)

		if (e.key === "Enter") {
			onAction?.(e)
		}
	}

    return (
        <div style={{"--rotation" : isToggled ? "90deg" : "0deg", ...style} as React.CSSProperties} className={twMerge("flex flex-col justify-around w-12 px-1 aspect-square group h-12 transition-transform rotate-(--rotation)", className)} onClick={handleClick} onKeyDown={handleKeyDown} {...rest}>
            {Array.from({ length : 3 }).map((_, index) => (
                <div style={{"--y" : index == 0 ? "-100%" : index == 2 ? "100%" : "0"} as React.CSSProperties} key={index} className="p-0.5 bg-root-fg rounded-2xl transition-transform group-hover:translate-y-(--y)" />
            ))}
        </div>
    )
}