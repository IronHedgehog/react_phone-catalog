import classNames from 'classnames';

import s from './ProductPrice.module.scss';

interface ProductPriceProps {
  price: number;
  fullPrice: number;
  showDiscount?: boolean;
  variant?: 'card' | 'details';
}

export const ProductPrice = ({
  price,
  fullPrice,
  showDiscount = false,
  variant = 'card',
}: ProductPriceProps) => (
  <div
    className={classNames(s.prices, {
      [s.details]: variant === 'details',
    })}
  >
    <p className={s.price}>${showDiscount ? price : fullPrice}</p>

    {showDiscount && <p className={s.oldPrice}>${fullPrice}</p>}
  </div>
);
