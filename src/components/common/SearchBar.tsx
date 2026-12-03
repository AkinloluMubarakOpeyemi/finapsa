import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder }) => (
  <input
    type="search"
    value={value}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder || 'Search...'}
    className="search-bar"
  />
);

export default SearchBar;
