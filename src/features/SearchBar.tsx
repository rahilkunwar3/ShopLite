import { LuSearch } from "react-icons/lu";  

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SearchBar({value, onChange}: SearchBarProps){
    return(
        <div className="relative w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LuSearch className="text-gray-400" size={18}/>
            </div>
            <input type="text" 
                placeholder="Search products by name..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border 
                border-gray-300 rounded-lg text-sm bg-white 
                placeholder-gray-500 focus:outline-none focus:ring-2 
                focus:ring-blue-500 focus:border-transparent transition-colors"
            />

        </div>
    )
}