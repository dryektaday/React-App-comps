// import PropTypes from 'prop-types';
import className from 'classnames';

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
}) {
  const classes = className('px-3 py-1.5 border', {
    'border-blue-600 bg-blue-500 text-white': primary,
    'border-gray-900 bg-gray-900 text-white': secondary,
    'border-green-500 bg-green-500 text-white': success,
    'border-yellow-400 bg-yellow-400 text-white': warning,
    'border-red-500 bg-red-500 text-white': danger,
    'bg-blue-500 hover:bg-blue-700 text-white font-bold rounded-full': pill,
    'rounded-full': rounded,
    'bg-white': outline,
    'text-blue-500': outline && primary,
    'text-gray-900': outline && secondary,
    'text-green-500': outline && success,
    'text-yellow-400': outline && warning,
    'text-red-500': outline && danger,
  });

  return <button className={classes}>{children}</button>;
}

Button.prototype = {
  checkVariationValue: () => {
    return new Error('Invalid props....');
  },
};
export default Button;
