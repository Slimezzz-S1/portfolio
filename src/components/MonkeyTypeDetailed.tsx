import monkeyTypeData from "@data/monkeytype.json"
import type { BaseTypingResultProps, ByMode, Mode, Mode2Only } from "./MonkeyTypePart"
import type { BaseComponentProps } from "@/lib/BaseComponentProps"
import { twMerge } from "tailwind-merge"

const summary = {
    fastest : monkeyTypeData.fastest
} as const satisfies {
	fastest : ByMode<BaseTypingResultProps>
}

export default function MonkeyTypeDetailed() {
    return (
        <section className="w-full">
            <div className="flex flex-col lg:flex-row gap-4 justify-between w-full">
                <Card mode={"time"} dataByMode2={summary.fastest.time} className="flex-1" />
                <Card mode={"time"} dataByMode2={summary.fastest.words} className="flex-1" />
            </div>
        </section>
    )
}

interface CardProps extends BaseComponentProps {
	mode : Mode
    dataByMode2 : Partial<Record<Mode2Only, BaseTypingResultProps>>
}

function Card({ mode, dataByMode2, className, ...rest } : CardProps) {	
	return (
		<div className={twMerge("grid grid-cols-2 lg:flex gap-4 bg-el-bg rounded-xl py-4", className)} {...rest}>
			{Object.entries(dataByMode2).map(([mode2, result], index) => (
				<div className="flex-1 lg:aspect-square py-2 flex flex-col items-center justify-center gap-2" key={index}>
					<span>
						{mode2} {mode}
					</span>

					<span className="text-4xl font-bold">
						{result.wpm.toFixed(0)}
					</span>

					<span className="text-xl">
						{result.accuracy}%
					</span>
				</div>
			))}
		</div>	
	)
}