import Navbar from './Navbar';

const PageLoadingSkeleton = () => (
  <div style={{ backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
    <Navbar />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="animate-pulse">
        <div className="bg-white rounded-2xl h-96" />
      </div>
    </div>
  </div>
);

export default PageLoadingSkeleton;
