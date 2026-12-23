import monkeyTypeData from "@data/monkeytype.json"
import type { BaseTypingResultProps, ByMode } from "./MonkeyTypePart"

const summary = {
    average : monkeyTypeData.average,
    fastest : monkeyTypeData.fastest,
    first : monkeyTypeData.first
} as const

export default function MonkeyTypeDetailed() {
    return (
        <section>
            <div>
                <Card type="Fastest" dataByMode={summary.fastest} />
            </div>
        </section>
    )
}

interface CardProps {
    type : string
    dataByMode : ByMode<BaseTypingResultProps>
}

function Card({ type, dataByMode } : CardProps) {
    return (
        <div>
            <h1>
                {type}
            </h1>

            <div>
                {Object.entries(dataByMode).map(([key, value]) => (
                    <div>
                        {key}
                    </div>
                ))}
            </div>
        </div>
    )
}