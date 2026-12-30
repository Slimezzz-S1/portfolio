// COMPONENTS
import { useEffect, useState, type RefObject } from "react"

export default function useIntersectionObserver(ref : RefObject<Element | null>, { threshold = 0, root = null, rootMargin = "0px" } : IntersectionObserverInit = {}) {
	const [isOnScreen, setIsOnScreen] = useState<boolean>(false)

	useEffect(() => {
		const element = ref.current
		if (!element) return

		const observer = new IntersectionObserver((entries) => {
			setIsOnScreen(entries[entries.length - 1].isIntersecting)
		}, { threshold, root, rootMargin })

		observer.observe(element)

		return () => observer.disconnect()
	}, [ref, threshold, root, rootMargin])

	return isOnScreen
}