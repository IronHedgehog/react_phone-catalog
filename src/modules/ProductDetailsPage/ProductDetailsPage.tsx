import { skipToken } from '@reduxjs/toolkit/query';
import { Loader } from '@shared/components';
import { Breadcrumbs } from '@shared/components/Breadcrumbs';
import { Container } from '@shared/components/Container';
import { ProductActions } from '@shared/components/ProductActions';
import { ProductPrice } from '@shared/components/ProductPrice';
import { ProductSpecs } from '@shared/components/ProductSpecs';
import { isValidCategory } from '@shared/constants/categories';
import {
  useGetProductDetailsQuery,
  useGetProductsQuery,
} from '@store/api/catalogApi';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { CapacitySelector } from './components/CapacitySelector';
import { ColorSelector } from './components/ColorSelector';
import { ProductGallery } from './components/ProductGallery/ProductGallery';

export const ProductDetailsPage = () => {
  const { productId } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const category = pathname.split('/')[1];

  const {
    currentData: variants,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetProductDetailsQuery(
    isValidCategory(category) && productId
      ? { category, itemId: productId }
      : skipToken,
  );

  const { data: products } = useGetProductsQuery();

  const catalogProduct = products?.find(
    item => item.itemId === productId && item.category === category,
  );

  const product = variants?.find(item => item.id === productId);

  const handleBack = () => {
    navigate(-1);
  };

  if (isLoading || (isFetching && !variants)) {
    return <Loader />;
  }

  if (isError) {
    return (
      <Container>
        <p>Something went wrong</p>

        <button type="button" onClick={() => refetch()}>
          Reload
        </button>
      </Container>
    );
  }

  if (!product) {
    return <p>Product was not found</p>;
  }

  const handleVariantChange = (color: string, capacity: string) => {
    const nextProduct = variants?.find(
      item => item.color === color && item.capacity === capacity,
    );

    if (!nextProduct || nextProduct.id === product.id) {
      return;
    }

    navigate(`/${category}/${nextProduct.id}`, {
      replace: true,
    });
  };

  return (
    <Container>
      <Breadcrumbs
        items={[
          {
            label: category,
            href: `/${category}`,
          },
          {
            label: product.name,
          },
        ]}
      />

      <button type="button" onClick={handleBack}>
        BACK
      </button>

      <h1>{product.name}</h1>

      <ProductGallery
        key={product.id}
        images={product.images}
        productName={product.name}
      />

      <ColorSelector
        colors={product.colorsAvailable}
        selectedColor={product.color}
        onColorChange={color => handleVariantChange(color, product.capacity)}
      />

      <CapacitySelector
        capacities={product.capacityAvailable}
        selectedCapacity={product.capacity}
        onCapacityChange={capacity =>
          handleVariantChange(product.color, capacity)
        }
      />
      <ProductPrice
        price={product.priceDiscount}
        fullPrice={product.priceRegular}
        showDiscount={product.priceDiscount < product.priceRegular}
      />
      {catalogProduct && <ProductActions product={catalogProduct} />}
      <ProductSpecs
        specs={[
          { label: 'Screen', value: product.screen },
          { label: 'Resolution', value: product.resolution },
          { label: 'Processor', value: product.processor },
          { label: 'RAM', value: product.ram },
        ]}
      />
    </Container>
  );
};
