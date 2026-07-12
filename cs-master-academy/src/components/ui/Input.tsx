"use client";

import { InputHTMLAttributes, forwardRef } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string };

const Input = forwardRef<HTMLInputElement, Props>(({ label, className = "", id, ...props }, ref) => {
  return (
    <label className="block text-sm">
      {label && <span className="mb-1.5 block font-medium text-navy-800">{label}</span>}
      <input
        ref={ref}
        id={id}
        className={`w-full rounded-lg border border-navy-900/15 bg-white px-3.5 py-2.5 text-navy-950 placeholder:text-navy-900/35 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 ${className}`}
        {...props}
      />
    </label>
  );
});
Input.displayName = "Input";

export default Input;
