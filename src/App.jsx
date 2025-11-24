import Name from "./components/Name";
import Description from "./components/Description";
import Price from "./components/Price";
import Image from "./components/Image";
import profilePic from "./assets/profile.jpeg";

import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const firstName = "Jimmy";
  function addTwoNums(a, b) {
    let num1 = a;
    let num2 = b;
    return num1 * num2;
  }
  return (
    <div className="container">
      {/* Product Card */}
      <div className="card">
        {addTwoNums(7, 9)}
        <Image />
        <div className="card-body">
          {addTwoNums(6, 34)}

          <Name type="just this" load={7} />
          <Price />
          <Description />
          <Name type={firstName} load={90} />

          <button className="buy-button">Add to Cart</button>
        </div>
      </div>

      {/* Greeting Section */}
      <div className="greeting-card">
        <h3 className="greeting-text">
          {firstName ? `Hello, ${firstName}` : "Hello, there!"}
        </h3>
        {firstName && (
          <img src={profilePic} alt="profile" className="user-avatar" />
        )}
      </div>
    </div>
  );
};

export default App;
