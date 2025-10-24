

export default function Footer () {
  // getting the real time 
  const getHour = new Date().getHours().toFixed(2);
  const openHour = 12;
  const closeHours = 22;

  const isOpen = getHour >= openHour && getHour <= closeHours;
  const time = isOpen < 12 ? getHour + ' am,' : getHour + ' pm,';

  console.log(isOpen);

  return (
    <>
      <footer>
        <h1>{time} We're currently open</h1>
      </footer>
    </>
  )
}