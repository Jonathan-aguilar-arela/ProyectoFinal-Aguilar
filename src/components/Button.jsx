function Button({ label, icon, styles, onClick, disabled }) {
  return (
    <button
      className={`${styles} ${disabled ? "opacity-50" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label} {icon}
    </button>
  )
}

export default Button