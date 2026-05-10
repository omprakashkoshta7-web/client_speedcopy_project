import BusinessProductListPage from '../components/business/BusinessProductListPage';

const PostersListPage = () => (
  <BusinessProductListPage
    category="posters"
    errorLabel="posters"
    title="Posters"
    description="Large format prints for maximum visual impact"
    defaultBg="#c9b8d4"
    previewKind="poster"
  />
);

export default PostersListPage;
