
export default function CardPizza ({ name, ingridients, price, photoName, soldOut}) {
  return(
    <>
     <img src={photoName} alt={name}/>
        <div className="card-pizza-info">
        <h3>{name}</h3>
        <span class="pizza-ingridients">{ingridients}</span>
        <span class="pizza-price">{price}</span>
     </div>
    </>
  )
}