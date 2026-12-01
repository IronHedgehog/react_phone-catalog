import type { ReactNode } from 'react';
import { useId } from 'react';

interface RadioGroupProps {
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  renderOption?: (option: string) => ReactNode;
}

export const RadioGroup = ({
  legend,
  options,
  value,
  onChange,
  renderOption,
}: RadioGroupProps) => {
  const groupId = useId();

  return (
    <fieldset>
      <legend>{legend}</legend>

      <div>
        {options.map(option => (
          <label key={option}>
            <input
              type="radio"
              name={groupId}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />

            <span>{renderOption ? renderOption(option) : option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};
