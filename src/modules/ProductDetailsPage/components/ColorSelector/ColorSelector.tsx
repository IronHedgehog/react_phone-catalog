import { RadioGroup } from '@shared/components/RadioGroup';

interface ColorSelectorProps {
  colors: string[];
  selectedColor: string;
  onColorChange: (color: string) => void;
}

export const ColorSelector = ({
  colors,
  selectedColor,
  onColorChange,
}: ColorSelectorProps) => (
  <RadioGroup
    legend="Available colors"
    options={colors}
    value={selectedColor}
    onChange={onColorChange}
  />
);
