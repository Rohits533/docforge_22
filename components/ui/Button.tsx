import { ButtonHTMLAttributes, forwardRef } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "dark" | "light" };
export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className = "", variant = "dark", ...rest },
  ref
) {
  const base = variant === "dark" ? "btn-push" : "btn-push-light";
  return <button ref={ref} className={`${base} font-bold ${className}`} {...rest} />;
});
