import BusinessProductListPage from '../components/business/BusinessProductListPage';

const BusinessCardsListPage = () => (
  <BusinessProductListPage
    category="business-cards"
    errorLabel="business cards"
    title="Business Cards"
    description="Professional business cards to make a lasting impression"
    defaultBg="#ffd6cc"
    previewKind="business-card"
  />
);

export default BusinessCardsListPage;
