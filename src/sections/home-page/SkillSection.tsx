// DATA
import { languagesData, toolsData, appsData } from "@data/sections"

// COMPONENTS
import Button from "@/components/Button"
import type { textDirection } from "@/components/main/Section"
import type { BaseComponentProps } from "@/lib/BaseComponentProps"
import { useNavigate } from "react-router"
import { twMerge } from "tailwind-merge"
import MonkeyTypeDetailed from "@/components/MonkeyTypeDetailed"

export interface ItemProps {    
	name : string
	Icon : React.FunctionComponent<React.SVGProps<SVGSVGElement>>
	descriptions? : string[]
	skillPercent? : number
	color? : string
}
interface ItemComponentProps extends ItemProps {
	className? : string
	style? : React.CSSProperties
	onClick? : () => void
	overrideClassName? : boolean
	overrideStyle? : boolean
}

interface ItemIconsProps {
	items? : ItemProps[]
	mode? : "icons" | "tiles" | "details"
}

interface SkillPartTitleProps extends BaseComponentProps {
	subText? : string
	text : string
	direction? : textDirection
}

const languages = languagesData
const tools = toolsData
const apps = appsData

export function ItemIcon({ name, Icon, color, descriptions, className, style, onClick, overrideClassName = false, overrideStyle = false } : ItemComponentProps) {
	return (
		<div style={overrideStyle ? style : {...{"--color" : color} as React.CSSProperties, ...style}} title={descriptions?.toString() ?? name} onClick={onClick} className={overrideClassName ? className : twMerge("w-20 h-20 border-2 rounded-2xl p-3 hover:border-(--color) hover:text-(--color) hover:scale-105 transition-all", className)}>
			<Icon className="w-full h-full" />
		</div>
	)
}

export function ItemDetailed({ name, Icon, color, descriptions, className, skillPercent, style, onClick, overrideClassName = false, overrideStyle = false } : ItemComponentProps) {
	return (
		<div style={overrideStyle ? style : {"--color" : color, ...style} as React.CSSProperties} className={overrideClassName ? className : twMerge("group grid grid-cols-[auto__auto_1fr] items-center gap-3 sm:gap-4 border-3 rounded-2xl px-3 py-3 transition-all hover:border-(--color) hover:scale-105 hover:bg-(--color)/10", className)} onClick={onClick} title={descriptions?.toString() ?? name}>
			<Icon className="w-20 sm:w-14 h-18 sm:h-14 aspect-square group-hover:text-(--color) transition-colors col-start-1 row-start-1 row-span-2 self-center" />

			<h3 className="text-2xl font-bold transition-colors group-hover:text-(--color) col-span-2">
				{name}
			</h3>

			{/* <div className="hidden sm:block flex-1" /> */}

			<p className="font-bold sm:text-center text-left text-xl sm:text-base row-start-2">
				{skillPercent}%
				{skillPercent?.toString().length != 3 && (
					<span className="opacity-0">
						0
					</span>
				)}
			</p>


			<div className="w-full row-start-2 col-span-2 h-4 border-3 rounded-full overflow-hidden">
				<div style={{"--x" : `-${100 - (skillPercent ?? 100)}%`} as React.CSSProperties} className="w-full h-full bg-(--color) translate-x-(--x) rounded-[inherit]" />
			</div>

			{descriptions && (
				<ul className="col-span-3 list-disc ml-12">
					{descriptions?.map((item, index) => (
						<li key={index} className="font-bold text-2xl">
							{item}
						</li>
					))}
				</ul>
			)}
		</div>
	)
}

export function ItemIcons({ items = languages, mode = "icons" } : ItemIconsProps) {
	switch (mode) {
		case "icons":
			return items.map(( item, index ) => (
				<ItemIcon
					key={index}
					name={item.name}
					Icon={item.Icon}
					skillPercent={item.skillPercent}
					color={item.color}
					descriptions={item.descriptions}
				/>
			))

		case "details":
			return items.map(( item, index ) => (
				<ItemDetailed
					key={index}
					name={item.name}
					Icon={item.Icon}
					skillPercent={item.skillPercent}
					color={item.color}
					descriptions={item.descriptions}
				/>
			))
			
		case "tiles":
			return items.map(( item, index ) => (
				<ItemIcon
					key={index}
					name={item.name}
					Icon={item.Icon}
					skillPercent={item.skillPercent}
					color={item.color}
					descriptions={item.descriptions}
				/>
			))

		default:
			throw new TypeError(`Invalid mode! "${mode}" is not a valid mode!`)
	}
}

function SkillPartTitle({text, subText, className, style, overrideClassName = false, direction = "start", ...rest} : Omit<SkillPartTitleProps, "overrideStyle">) {
	return (
		<div style={style} className={overrideClassName ? className : twMerge("mb-4", className)} {...rest}>
			<h2 className={"text-5xl font-bold mb-4" + " " + (direction === "end" ? "text-end" : direction === "center" ? "text-center" : "text-start")}>
				{text} <span className="text-lg opacity-50 font-normal" >{subText}</span>
			</h2>

			<div className={"w-full h-1" + " " + (direction === "end" ? "bg-linear-270 from-root-fg to-root-bg" : direction === "center" ? "bg-linear-90 from-root-bg via-root-fg to-root-bg" : "bg-linear-90 from-root-fg to-root-bg")} />
		</div>
	)
}

export default function SkillSection() {
	const navigate = useNavigate()

	return (
		<section className="p-4 xs:p-4 xsm:p-6 sm:p-8 flex flex-col gap-8 items-stretch">

			<SkillPartTitle text="Typing" subText="fastest" />

			<MonkeyTypeDetailed />

			<div className="flex flex-col lg:flex-row gap-16">
				<div className="flex-1 w-full lg:w-1/2 flex flex-col justify-center items-start py-8">
					<h1 className="text-7xl font-black">
						What I use
					</h1>

					<p>
						Tech stacks and apps I've used throughout years of learning web development, animation, and video editing
					</p>
				</div>

				<div className="flex flex-col items-center gap-8 flex-1 w-full lg:w-1/2">
					<div className="grid grid-cols-[repeat(auto-fit,minmax(5rem,1fr))] gap-2 w-full">
						<ItemIcons items={languages} />
						<ItemIcons items={tools} />
						<ItemIcons items={apps} />
					</div>
				</div>
			</div>

			<div className="flex flex-col gap-6 items-center">
				<h1 className="text-4xl font-bold">
					Theres more to me than meets the eye
				</h1>

				<p>
					These are the summary of my skill, you can find out more by pressing this button
				</p>

				<Button text="More" className="self-center w-90 max-w-full" onClick={() => navigate("/skills")} />
			</div>

		</section>
	)
}