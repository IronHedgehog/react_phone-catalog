import { skipToken } from '@reduxjs/toolkit/query';
import { Loader } from '@shared/components';
import { Breadcrumbs } from '@shared/components/Breadcrumbs';
import { Container } from '@shared/components/Container';
import { isValidCategory } from '@shared/constants/categories';
import { useGetProductDetailsQuery } from '@store/api/catalogApi';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ProductGallery } from './components/ProductGallery/ProductGallery';

export const ProductDetailsPage = () => {
  const { productId } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const category = pathname.split('/')[1];
  const { currentData, isLoading, isFetching } = useGetProductDetailsQuery(
    isValidCategory(category) && productId
      ? { category, itemId: productId }
      : skipToken,
  );

  const handleBack = () => {
    navigate(-1);
  };

  if (isLoading || (isFetching && !currentData)) {
    return <Loader />;
  }

  if (!currentData) {
    return <p>Product was not found</p>;
  }

  return (
    <Container>
      <Breadcrumbs
        items={[
          {
            label: category,
            href: `/${category}`,
          },
          {
            label: currentData.name,
          },
        ]}
      />
      <button type="button" onClick={handleBack}>
        BACK
      </button>
      <h1>{currentData.name}</h1>
      <ProductGallery
        images={currentData.images}
        productName={currentData.name}
      />
    </Container>
  );
};
