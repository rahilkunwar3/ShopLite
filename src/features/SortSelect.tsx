import React from 'react'

export type SortOption = "featured" | "price-asc" | "price-desc" | "title-asc";

interface SortSelectProps{
    value: SortOption;
    onChange: (value: SortOption) => void;
}

export default function SortSelect({value, onChange}: SortSelectProps){
  return (
    <div className='flex items-center gap-2'>
        <span className='text-sm text-gray-500'>Sort</span>
        <select value={value} onChange={(e) => onChange(e.target.value as SortOption)}
            className='border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none
            focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer'>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low and High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title-asc">Title: A-Z</option>
        </select>
    </div>
  )
}
