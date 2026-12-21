import { type SubmitEvent } from 'react';

interface SearchFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
}

export const SearchForm = ({ value, onChange, onSubmit }: SearchFormProps) => (
  <form onSubmit={onSubmit}>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search characters..."
    />
    <button type="submit">Search</button>
  </form>
);
