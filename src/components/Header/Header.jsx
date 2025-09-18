import styles from "./Header.module.css";

function Header() {
  const Nav_array = ["Tour", "prices", "About", "F.A.Q", "Support"];

  return (
    <div className={styles.header}>
      <img src="/img/Startup 3.svg" alt="" />
      <ul className={styles.nav_bar}>
        {Nav_array.map((eachElement) => (
          <li>{eachElement}</li>
        ))}
      </ul>
    </div>
  );
}

export default Header;
