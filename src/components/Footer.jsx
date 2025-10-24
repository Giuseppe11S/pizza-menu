

export default function Footer () {
  // getting the real time 
  const getHour = new Date().getHours();
  const openHour = 12;
  const closeHours = 22;

  const isOpen = getHour >= openHour && getHour <= closeHours;
  const time = isOpen < 12 ? getHour + ' am' : getHour + ' pm';

  console.log(isOpen);

  return (
    <>
      <footer>
        <h1>
        {isOpen
          ? `${time} — We're open!`
          : `${time} — Sorry we're closed.`}
        </h1>
      </footer>
    </>
  )
}