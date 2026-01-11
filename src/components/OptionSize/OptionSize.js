import styles from "./OptionSize.module.scss";
import PropTypes from "prop-types";

const OptionSize = ({size, currentSize, setCurrentSize}) => {


  return (
      <li key={size.name}>
        <button type="button"
                className={currentSize === size ? styles.active : ''}
                onClick={() => setCurrentSize(size)}>{size.name}</button>
      </li>
  );
}

OptionSize.propTypes = {
  size: PropTypes.object.isRequired,
  currentSize: PropTypes.object.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
}

export default OptionSize;