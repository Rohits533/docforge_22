import { HTMLAttributes } from "react";
export function Card({ className = "", ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`bg-white border-2 border-black rounded-xl shadow-brutal ${className}`} {...rest} />;
}
