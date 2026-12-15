import React from 'react'

interface CategoryFilterProps{
    categories: string[];
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
}

export default function  CategoryFilter({
    categories,
    selectedCategory,
    onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
        {categories.map((category) => (
            <button key={category} onClick={() => onSelectCategory(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors 
                    ${selectedCategory === category ? "bg-blue-700 text-white" :  "bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer "}`}>
                {category}
            </button>
        ))}
    </div>
  )
}
