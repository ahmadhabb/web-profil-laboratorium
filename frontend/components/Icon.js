// Ikon Google Material Symbols Rounded.
// Pakai: <Icon name="mail" /> — `name` adalah nama ikon Material Symbols.
export default function Icon({ name, className = '', ...rest }) {
  return (
    <span className={`material-symbols-rounded ${className}`} aria-hidden="true" {...rest}>
      {name}
    </span>
  );
}
