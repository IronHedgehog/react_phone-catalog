import s from './ProductPrice.module.scss';

interface ProductPriceProps {
  price: number;
  fullPrice: number;
  showDiscount?: boolean;
}

export const ProductPrice = ({
  price,
  fullPrice,
  showDiscount = false,
}: ProductPriceProps) => (
  <div className={s.prices}>
    {showDiscount ? (
      <>
        <p className={s.price}>${price}</p>
        <p className={s.oldPrice}>${fullPrice}</p>
      </>
    ) : (
      <p className={s.price}>${fullPrice}</p>
    )}
  </div>
);
