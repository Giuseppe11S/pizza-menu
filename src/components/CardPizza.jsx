
export default function CardPizza ({ name, ingridients, price, photoName, soldOut}) {
  return(
    <>
     <span>{name}</span>
     <span>{ingridients}</span>
     <span>{price}</span>
     <img src={photoName} alt={name}/>
     <span>{soldOut ? "Sold out" : "Avaible"}</span>
    </>
  )
}