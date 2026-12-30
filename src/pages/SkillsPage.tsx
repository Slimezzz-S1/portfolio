// COMPONENTS
import WIPPage from "./WIPPage"
import HeroSection from "@/sections/skills/HeroSection"
import MonkeyTypeDetailed from "@/components/MonkeyTypeDetailed"

export default function SkillsPage() {
	return (
		<section className="flex flex-col items-center w-full max-w-hd mx-auto">
			<HeroSection />

			<section className="p-4 xs:p-4 xsm:p-6 sm:p-8 w-full flex flex-col items-center gap-4">
                <MonkeyTypeDetailed />
                
				<WIPPage />
			</section>

		</section>
	)
}