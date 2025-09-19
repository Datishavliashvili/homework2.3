import styles from "./Card.module.css";

function Card() {
  const Card_array = [
    "A high-quality solution for a beautiful startup website",
    "Startups can save money on design and code and use those savings to develop the business.",
    "Startup Framework includes great form options for your startup projects.",
  ];

  return (
    <ul className={styles.card_cont}>
      {Card_array.map((eachElement) => (
        <li>{eachElement}</li>
      ))}
    </ul>
  );
}

export default Card;
