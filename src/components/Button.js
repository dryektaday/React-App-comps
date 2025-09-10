import PropTypes from 'prop-types';
import classNames from 'classnames';

// const finalClassName = className('px-1,5', {
//   'bg-blue-500': true,
//   'text-yellow-500': true,
// });

// console.log(finalClassName);

function Button({
  children,
  primary,
  secondary,
  success,
  warning,
  danger,
  outline,
  rounded,
  pill,
  onClick,
  ...rest
}) {
  const classes = classNames(
    rest.className,
    'px-3 py-1.5 border transition-colors duration-200 flex items-center gap-2',

    {
      'border-blue-600': primary,
      'border-gray-900': secondary,
      'border-green-500': success,
      'border-yellow-400': warning,
      'border-red-500': danger,
      'bg-blue-500 hover:bg-blue-700': primary && !outline,
      'bg-gray-900 hover:bg-gray-800': secondary && !outline,
      'bg-green-500 hover:bg-green-600': success && !outline,
      'bg-yellow-400 hover:bg-yellow-500': warning && !outline,
      'bg-red-500 hover:bg-red-600': danger && !outline,
      'bg-white': outline,
      'text-white': !outline,
      'text-blue-500': outline && primary,
      'text-gray-900': outline && secondary,
      'text-green-500': outline && success,
      'text-yellow-400': outline && warning,
      'text-red-500': outline && danger,
      'rounded-full': rounded || pill,
      'font-bold': pill,
      'hover:bg-gray-100': outline,
    }
  );

  return (
    <button {...rest} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node,
  primary: PropTypes.bool,
  secondary: PropTypes.bool,
  success: PropTypes.bool,
  warning: PropTypes.bool,
  danger: PropTypes.bool,
  outline: PropTypes.bool,
  rounded: PropTypes.bool,
  pill: PropTypes.bool,
};
export default Button;
