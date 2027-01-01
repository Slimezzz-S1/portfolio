export interface RolesDataProps {
	roles : string[]
	delayEachLetter : number
	holdDuration : number
}

export interface UnderscoreDataProps {
	duration : number
	staggerDelay : number
	holdDuration : number
}

export interface EpicSectionDataProps {
	roles : string[]
}

export interface AboutMeDataProps {
	transitionTime : number
	delay : number
	delayMid : number
	roles : string[]
}

export interface tmp {
	images : string[]
	carouselText : string
	carouselAmount : number       
}

export interface BuiltWithStackProps {
	name : string
	href : string
}