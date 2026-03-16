import { S } from "vitest/dist/chunks/config.d.D2ROskhv.js"

type Props = {
  children: string
  size?: string
}

export default function Typeograhy({ children, size = "text-xl" }: Props) {
  return <p className={size}>{children}</p>
}
