// DATA
import { todoData } from "@data/sections"

// COMPONENTS
import useClientVisibility from "@/hooks/useClientVisibility"
import { useEffect, useRef, useState } from "react"
import { animate, stagger } from "animejs"
import { SectionTitle } from "@/components/main/Section"
import { twMerge } from "tailwind-merge"

export interface TodoItemProps {
	name : string
	description? : string
	isChecked : boolean | "halfway"
}

interface TodoItemComponentProps extends TodoItemProps {
	className? : string
	style? : React.CSSProperties
}

interface todoSectionProps {
	todoList? : TodoItemProps[]
}

const todos = todoData

export default function TodosSection({todoList = todos} : todoSectionProps) {
	const sectRef = useRef<HTMLDivElement | null>(null)
	const itemsRef = useRef<HTMLDivElement | null>(null)
	const isVisible = useClientVisibility(sectRef, {threshold : 0.3})
	const [isVisibleOnce, setIsVisibleOnce] = useState<boolean>(false)

	useEffect(() => {
		if (isVisible) {
			setIsVisibleOnce(true)
		}

	}, [ isVisible ])

	useEffect(() => {
		if ( !isVisibleOnce || !itemsRef.current ) return

		animate(itemsRef.current.children, {
			opacity : ["0", "1"],
			y : (_, index) =>  [`-${100 * index!}%`, "0"],
			duration : 700,
			delay : stagger(100)
		})
		return
	}, [isVisibleOnce])

	return (
		<section ref={sectRef} className="p-4 xs:p-4 xsm:p-6 sm:p-8 flex flex-col gap-4">
			<SectionTitle text="Goals" />

			<div>
				<div ref={itemsRef} className="flex flex-col gap-4">
					{todoList.map((item, index) => (
						<TodoItem
							key={index}
							name={item.name}
							description={item.description}
							isChecked={item.isChecked}
							style={{ "opacity" : "0" } as React.CSSProperties}
						/>
					))}
				</div>
			</div>
		</section>
	)
}

export function TodoItem({name, description, isChecked, className, style} : TodoItemComponentProps) {
	return (
		<div style={style} className={twMerge("grid grid-cols-[3rem_1fr] gap-x-4", className)}>
			<div className={twMerge("w-12 h-12 aspect-square border-2 rounded-lg", typeof isChecked === "boolean" && isChecked ? "bg-root-fg" : isChecked === "halfway" ? "bg-hatch" : "bg-none")} />

			<h2 className="text-2xl font-bold self-center">
				{name}
			</h2>

			{description && (
				<div className="flex items-center gap-2 col-start-2">
					<div className="min-w-4 aspect-square border-b-2 border-l-2 rounded-bl-xl mb-3 mt-1 self-start" />

					<p>
						{description}
					</p>
				</div>
			)}
		</div>
	)
}