import BusinessProductListPage from '../components/business/BusinessProductListPage';

const CustomStationeryListPage = () => (
  <BusinessProductListPage
    category="stationery"
    errorLabel="stationery"
    title="Custom Stationery"
    description="Bespoke stationery items tailored to your brand"
    defaultBg="#d4c9b8"
    previewKind="stationery"
  />
);

export default CustomStationeryListPage;
