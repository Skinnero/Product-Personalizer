import styles from "./OptionColor.module.scss";
import clsx from "clsx";
import PropTypes from "prop-types";

const OptionColor = ({color, currentColor, setCurrentColor}) => {

  const prepareColorClassKey = (string) => {
    return `color${string.charAt(0).toUpperCase()}${string.slice(1)}`;
  }

  return (
      <li>
        <button type="button"
                className={currentColor === color ? clsx(styles.active, styles[prepareColorClassKey(color)]) : styles[prepareColorClassKey(color)]}
                onClick={() => setCurrentColor(color)}/>
      </li>
  );
}

OptionColor.propTypes = {
  color: PropTypes.string.isRequired,
  currentColor: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
}

export default OptionColor;