import CardPizza from './CardPizza'; // prop
import pizza from '../../data/pizza'; // pizza array object

export default function CardPizzaList () {

  return (
    <> 
    {/* container with all the elements mapped with prop*/}
    <div className="cnt-pizza">
          {pizza.map((pizza) => (
              <div className="card-pizza">
                <CardPizza
                photoName={pizza.photoName}
                name={pizza.name}
                ingridients={pizza.ingredients}
                price={pizza.price.toFixed(2) + '€'}
                soldOut={pizza.soldOut}/>
          </div>))}
    </div>
    </>
  )
}