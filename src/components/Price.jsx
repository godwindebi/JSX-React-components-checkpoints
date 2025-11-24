import productData from "../product";

const Price = () => {
    return (
        <div className="price-container">
            <span className="currency">N</span>
            <span className="price-amount">{productData.price}</span>
            <span className="price-period">/each</span>
        </div>
    )
}

export default Price;