export function SimpleLayout({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children?: React.ReactNode
}) {
  return (
    <section className="reading">
      <h1>{title}</h1>
      <p className="lede">{intro}</p>
      {children}
    </section>
  )
}
