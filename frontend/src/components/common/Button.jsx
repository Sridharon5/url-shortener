function Button({
  text,
  onClick,
  variant = "primary",
  disabled = false,
}) {

  let buttonStyles =
    "px-5 py-2 rounded-lg text-white transition";

  if (variant === "primary") {
    buttonStyles += " bg-blue-500 hover:bg-blue-600";
  }

  if (variant === "danger") {
    buttonStyles += " bg-red-500 hover:bg-red-600";
  }

  if (variant === "success") {
    buttonStyles += " bg-green-500 hover:bg-green-600";
  }

  if (disabled) {
    buttonStyles += " opacity-50 cursor-not-allowed";
  }

  return (
    <button
      className={buttonStyles}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}

export default Button;