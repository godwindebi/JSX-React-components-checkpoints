import productData from "../product";

const Image = () => {
    return (
        <div className="image-wrapper">
            <img src={productData.image} alt={productData.name} className="product-image" />
            <div className="image-overlay">
                <span className="=view-text"></span>
            </div>
        </div>
    )
}

export default Image;