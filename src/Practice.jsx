import ProductCard from "./components/Practice/Card";
import "./App.css";

const MainApp = () => {
  const headingStyle = {color: "blue", textAlign: "center"}
  let t = "Men's Shirt"
  return (
    <div className="main-container">
      <h3 style={headingStyle}>React Props</h3>
      <ProductCard
        title={t}
        description="This is a unique shirt for men"
      />
      <br />
      <ProductCard
        title="Bracelet"
        description="This bracelet is second to none"
        children={<h3>Hello there</h3>}
      />
       <br />

      <ProductCard
        title="Women's Shoe"
        description="This is a stylish shoe for women"
        price={60}
      >
        <h3 style={{fontStyle: "italic"}}>hello Esosa</h3>
      </ProductCard>
    </div>
  );
};

export default MainApp;
