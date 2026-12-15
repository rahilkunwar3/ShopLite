import { type InputHTMLAttributes } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement>{
    label: string;
    error?: string;
}

export default function FormField({ label, error, id, ...props }: FormFieldProps) {
    return (
        <div className="flex flex-col gap-1.5 mb-4">
            <label htmlFor={id} className="text-sm font-medium text-gray-700">
                {label}
            </label>
            <input id={id} className={`px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 
                focus:ring-blue-500 focus: border-transparent transition-colors ${error ? "border-red-50": "border-gray-300 bg-white"}`} {...props}/>
            {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
        </div>
    )
}