// DATA
// import Activities from "@/components/Activities"
// import githubData from "@/constants/data/github.json"
// import monkeytypeData from "@/constants/data/monkeytype.json"
// import leetcodeData from "@/constants/data/leetcode.json"

// import ProfileCard from "@/components/ProfileCard"
import WIPPage from "./WIPPage"
// import image from "@/assets/gallery/zyl/Zyl.png"
import HeroSection from "@/sections/skills/HeroSection"
import MonkeyTypeDetailed from "@/components/MonkeyTypeDetailed"

export default function SkillsPage() {
	return (
		<section className="flex flex-col items-center w-full">

			<HeroSection />

			{/* <ProfileCard
				profileImage={image}
				title="test"
				description="this is example of description"
				stats={[
					{
						title : "test",
						text : "meow"
					}
				]}
			/> */}


			<section className="p-4 xs:p-4 xsm:p-6 sm:p-8">
                <MonkeyTypeDetailed />
                
				<WIPPage />
			</section>

		</section>
	)
}