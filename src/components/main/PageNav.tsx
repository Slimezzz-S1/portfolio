// COMPONENTS
import usePage from "@/lib/usePage"
import type { BaseComponentProps } from "@/lib/BaseComponentProps"
import { twMerge } from "tailwind-merge"

export interface NavProps {
	name : string
	Icon : React.FunctionComponent<React.SVGProps<SVGSVGElement>>
	idElement : string
	summary? : string
	element? : React.ReactElement | React.ReactElement[]
	options? : ScrollIntoViewOptions
	onClick? : () => void
}

interface PageNavProps extends BaseComponentProps<"button"> {
	navList? : NavProps[]
}

function NavBig({ name, Icon, idElement, summary, options, onClick } : Omit<NavProps, "element">) {

	const onAnchorClick = (e : React.MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault()
		onClick?.()

		if (!document.querySelector("#" + idElement)) return

		document.querySelector("#" + idElement)?.scrollIntoView(options ?? { behavior : "smooth", block : "center" })
	}

	return (
		<a 
			className="relative flex gap-2 justify-start border-l-3 px-3 py-2 items-center overflow-hidden group"
			title={summary}
			href={"#" + idElement}
			onClick={onAnchorClick}
		>
			<div className="absolute top-0 left-0 w-full h-full bg-linear-90 from-root-fg/50 to-none transition-transform translate-x-[-30%] group-hover:translate-x-0" />

			<Icon className="aspect-square w-10" />

			<h2 className="font-bold text-xl">
				{name}
			</h2>
		</a>
	)
}

export default function PageNav({ navList, onClick, className, style, overrideClassName, ...rest} : PageNavProps) {
	const page = usePage()
	const nav  = page?.nav ?? (navList ?? [])

	return (
		<nav style={style} className={overrideClassName ? className : twMerge("flex flex-col p-4 gap-4", className)} {...rest}>
			{nav.map((item, index) => (
				<NavBig key={index} {...item} />
			))}
		</nav>
	)
}

export function PageHeaderNav({navList, onClick, className, style, overrideClassName, ...rest} : PageNavProps) {
	const page = usePage()
	const nav = page?.nav ?? (navList ?? [])

	const handleClick = (e : React.MouseEvent<HTMLButtonElement, MouseEvent>, item : NavProps) => {
		e.preventDefault()

		onClick?.(e)

		if (!document.querySelector("#" + item.idElement)) return

		document.querySelector("#" + item.idElement)?.scrollIntoView(item.options ?? { behavior : "smooth", block : "center" })		
	}

	return (
		<nav style={style} className={overrideClassName ? className : twMerge("flex gap-4", className)} {...rest}>
			{nav.map((item, index) => (
				<button key={index} className="relative text-xl cursor-pointer px-3 pb-2 min-w-[3em] h-full flex after:absolute after:bottom-1.5 after:left-2 after:right-2 after:h-0.5 after:bg-white after:transition-all hover:after:left-0 hover:after:right-0 focus-visible:after:left-0 focus-visible:after:right-0" onClick={(e) => handleClick(e, item)}>
					<div className="self-center text-center w-full z-2 font-bold">
						{item.name}
					</div>
				</button>
			))}
		</nav>
	)
}