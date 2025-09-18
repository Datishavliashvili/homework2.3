import styles from "./Hero.module.css";
function Hero() {
  return (
    <div className={styles.main_hero}>
      <h1>Build Your Own Site like a </h1>
      <h1> Lego Constructor</h1>
      <p>We have created a new product that will help designers,</p>
      <p> developers and companies create websites for their</p>
      <p>startups quickly and easily.</p>
      <div className={styles.btn_cont}>
        <button className={styles.hero_but}>Log In</button>
        <button className={styles.hero_but1}>sign up</button>
      </div>
    </div>
  );
}

export default Hero;
