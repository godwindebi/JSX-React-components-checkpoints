import PropTypes from "prop-types";

const ProductCard = ({ title, description, price, children}) => {
    let discount = 0.3
    const handleClick = () => {
        alert("Hello and welcome")
    }
    return (
        <div className="card-container">
            <h3>{title}</h3>
            <p>{description}</p>
            <p>N{price * (1 - discount)}</p>
            <input />

            <button onClick={handleClick}>Buy Now</button>
            {/* <p>{children}</p> */}
        </div>
    )
}

ProductCard.propTypes = {
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired
}

export default ProductCard;