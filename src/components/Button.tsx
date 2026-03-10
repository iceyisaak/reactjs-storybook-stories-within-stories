type ButtonVariant = "primary" | "secondary" | "danger";

interface ButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
}

const Button = ({ variant, className, ...props }: ButtonProps) => {
  const variantClasses: Record<ButtonVariant, string> = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    danger: "btn-danger",
  };

  const variantClass = variant ? variantClasses[variant] : "";

  return <button className={`${variantClass} ${className ?? ""}`} {...props} />;
};

export default Button;
