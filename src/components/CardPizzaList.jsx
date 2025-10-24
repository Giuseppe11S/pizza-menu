import CardPizza from './CardPizza';
import data from '../data';

export default function CardPizzaList () {

  return (
    <>
      <div className="cnt-pizza">
        {data.map((pizza) => (
            <CardPizza
            name={pizza.name}
            ingridients={pizza.ingredients}
            price={pizza.price}
            photoName={pizza.photoName}
            soldOut={pizza.soldOut}/>
        ))}
    </div>
    </>
  )
}