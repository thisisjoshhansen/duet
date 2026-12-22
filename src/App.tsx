import { useFitText } from './useFitText'

export default function App() {
  const ref = useFitText<HTMLHeadingElement>(0.9)

  return (
    <main className="stage">
      <h1 ref={ref} className="headline">
        Hello <span className="duet">Duet</span> World
      </h1>
    </main>
  )
}
