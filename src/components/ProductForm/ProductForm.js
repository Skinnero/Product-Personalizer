import styles from "./ProductForm.module.scss";
import Button from "../Button/Button";
import PropTypes from "prop-types";
import OptionColor from "../OptionColor/OptionColor";
import OptionSize from "../OptionSize/OptionSize";

const ProductForm = ({title, getPrice, currentColor, setCurrentColor, currentSize, setCurrentSize, colors, sizes}) => {

  const showSummary = e => {
    e.preventDefault();
    console.log("Summary");
    console.log("===============");
    console.log("Name: " + title);
    console.log("Price: " + getPrice());
    console.log("Size: " + currentSize.name);
    console.log("Color: " + currentColor);
  }

  return (
      <form onSubmit={showSummary}>
        <div className={styles.sizes}>
          <h3 className={styles.optionLabel}>Sizes</h3>
          <ul className={styles.choices}>
            {sizes.map(size => <OptionSize key={size.name} size={size} currentSize={currentSize}
                                           setCurrentSize={setCurrentSize}/>)}
          </ul>
        </div>
        <div className={styles.colors}>
          <h3 className={styles.optionLabel}>Colors</h3>
          <ul className={styles.choices}>
            {colors.map(color => <OptionColor key={color} color={color} currentColor={currentColor}
                                              setCurrentColor={setCurrentColor}/>)}
          </ul>
        </div>
        <Button className={styles.button}>
          <span className="fa fa-shopping-cart"/>
        </Button>
      </form>
  );
}

ProductForm.propTypes = {
  title: PropTypes.string.isRequired,
  getPrice: PropTypes.func.isRequired,
  currentColor: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
  currentSize: PropTypes.object.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
  colors: PropTypes.array.isRequired,
  sizes: PropTypes.array.isRequired,
}

export default ProductForm;