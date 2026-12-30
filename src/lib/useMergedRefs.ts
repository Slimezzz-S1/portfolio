// COMPONENTS
import { useCallback, type RefCallback, type Ref, type RefObject } from "react"

export default function useMergedRefs<T>(refs: (Ref<T> | undefined)[]): RefCallback<T> {
    return useCallback((node: T | null) => {
        const cleanups = refs.map((ref) => {
            if (typeof ref === "function") {
                return ref(node)
            }

            if (ref) {
                const objectRef = ref as RefObject<T | null>
                objectRef.current = node
            }

            return undefined
        })

        return () => {
            cleanups.forEach((cleanup, i) => {
                if (typeof cleanup === "function") {
                    cleanup()
                    return
                }

                const ref = refs[i]

                if (typeof ref === "function") {
                    ref(null)
                } else if (ref) {
                    const objectRef = ref as RefObject<T | null>
                    objectRef.current = null
                }
            })
        }
    }, refs)
}