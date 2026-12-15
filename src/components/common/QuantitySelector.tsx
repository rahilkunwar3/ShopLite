interface QuantitySelectorProps {
    quantity: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
}

export default function QuantitySelector({
    quantity,
    onChange,
    min = 1,
    max = 99,
}: QuantitySelectorProps){
    return(
        <div className="flex items-center border border-gray-300 rounded-lg w-max bg-white">
            <button type="button" onClick={() => onChange(quantity > min ? quantity - 1 : min)}
                disabled={quantity <= min}
                className="px-4 py-2 text-gray-600 hover:bg-gray-50 disabled:opacity-50 
                disabled:cursor-not-allowed rounded-l-lg font font-medium">
                -
            </button>
            <span className="px-4 py-2 text-gray-900 font-medium border-x border-gray-300 min-w-12 text-center">
                {quantity}
            </span>
            <button type="button" onClick={() => onChange(quantity < max ? quantity + 1: max)}
            disabled={quantity >= max}
            className="px-4 py-2 text-gray-600 hover:bg-gray-50 disabled:opacity-50 
            disabled:cursor-not-allowed rounded-r-lg font-medium">
                +
            </button>
        </div>
    );
}