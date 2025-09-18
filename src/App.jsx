import Button from "./components/Button/Button";
import Card from "./components/Card/Card";
import Header from "./components/Header/Header";
import Navigation from "./components/Header/Navigation/Navigation";
import Hero from "./components/Hero/Hero";
import "./global.css";

function App() {
  return (
    <div>
      <Header />;
      <Navigation />;
      <Hero />;
      <Button />;
      <Card />;
    </div>
  );
}

export default App;
