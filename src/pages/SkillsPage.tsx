// COMPONENTS
import WIPPage from "./WIPPage"
import HeroSection from "@/sections/skills/HeroSection"
import MonkeyTypeDetailed from "@/components/MonkeyTypeDetailed"
import { toolsData } from "@/constants/data/sections"
import { ItemIcons } from "@/sections/home-page/SkillSection"

const tools = toolsData

export default function SkillsPage() {
	return (
		<section className="flex flex-col items-center w-full max-w-hd mx-auto overflow-x-clip">
			<HeroSection />

			<section className="p-4 xs:p-4 xsm:p-6 sm:p-8 w-full flex flex-col items-center gap-4">
                <MonkeyTypeDetailed />
                

				<div className="flex flex-col gap-4 justify-center lg:grid grid-cols-2 xl:grid-cols-3">
					<ItemIcons items={tools} mode={"details"} />
				</div>
				
				<WIPPage />
			</section>

		</section>
	)
}