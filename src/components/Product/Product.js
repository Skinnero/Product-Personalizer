import styles from './Product.module.scss';
import PropTypes from "prop-types";
import {useState} from "react";
import ProductImage from "../ProductImage/ProductImage";
import ProductForm from "../ProductForm/ProductForm";

const Product = ({name, title, basePrice, colors, sizes}) => {

  const [currentColor, setCurrentColor] = useState(colors[0]);
  const [currentSize, setCurrentSize] = useState(sizes[0]);

  const getPrice = () => {
    return basePrice + currentSize.additionalPrice;
  }

  return (
      <article className={styles.product}>
        <ProductImage name={name} title={title} currentColor={currentColor}/>
        <div>
          <header>
            <h2 className={styles.name}>{title}</h2>
            <span className={styles.price}>Price: {getPrice()}$</span>
          </header>
          <ProductForm
              title={title}
              getPrice={getPrice}
              currentColor={currentColor}
              setCurrentColor={setCurrentColor}
              currentSize={currentSize}
              setCurrentSize={setCurrentSize}
              colors={colors}
              sizes={sizes}/>
        </div>
      </article>
  )
};

Product.propTypes = {
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  basePrice: PropTypes.number.isRequired,
  colors: PropTypes.array.isRequired,
  sizes: PropTypes.array.isRequired,
}

export default Product;