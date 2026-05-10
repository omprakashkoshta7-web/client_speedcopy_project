import BusinessProductListPage from '../components/business/BusinessProductListPage';

const BrochuresListPage = () => (
  <BusinessProductListPage
    category="brochures"
    errorLabel="brochures"
    title="Brochures"
    description="Elegant multi-page layouts for detailed presentations"
    defaultBg="#d4c5f9"
    previewKind="brochure"
  />
);

export default BrochuresListPage;
