import BusinessProductListPage from '../components/business/BusinessProductListPage';

const FlyersListPage = () => (
  <BusinessProductListPage
    category="flyers"
    errorLabel="flyers"
    title="Flyers & Leaflets"
    description="High-impact marketing materials for your campaigns"
    defaultBg="#ffd6cc"
    previewKind="flyer"
  />
);

export default FlyersListPage;
