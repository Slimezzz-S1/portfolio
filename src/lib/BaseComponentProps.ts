// COMPONENTS
import type { ComponentProps, ElementType } from "react"

export type BaseComponentProps<T extends ElementType = "div"> = ComponentProps<T> & {
    overrideClassName? : boolean
    overrideStyle? : boolean
}