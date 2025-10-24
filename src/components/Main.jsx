import CardPizzaList from "../components/pizza/CardPizzaList"

export default function Menu () {
  return (
    <>
      <main className="menu">
         <h2>{'Our Menu'.toUpperCase()}</h2>
        <CardPizzaList/>
      </main>
    </>
  )
}