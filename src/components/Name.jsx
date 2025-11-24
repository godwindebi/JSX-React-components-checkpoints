import productData from "../product";

const Name = ({load, type}) => {
//   console.log(props);
  return (
    <div className="product-name">
      <h3>{productData.name}</h3>
      <p>{load}</p>
      <p>{type}</p>
    </div>
  );
};

export default Name;
