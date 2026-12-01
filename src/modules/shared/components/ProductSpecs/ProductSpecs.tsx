import s from './ProductSpecs.module.scss';

interface ProductSpec {
  label: string;
  value: string;
}

interface ProductSpecsProps {
  specs: ProductSpec[];
}

export const ProductSpecs = ({ specs }: ProductSpecsProps) => (
  <dl className={s.specs}>
    {specs.map(({ label, value }) => (
      <div key={label} className={s.spec}>
        <dt className={s.label}>{label}</dt>
        <dd className={s.value}>{value}</dd>
      </div>
    ))}
  </dl>
);
