import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar';
import MarqueeBanner from '../MarqueeBanner';
import Footer from '../Footer';
import PageLoadingSkeleton from '../PageLoadingSkeleton';
import productService from '../../services/product.service';

type PreviewKind = 'business-card' | 'flyer' | 'brochure' | 'poster' | 'letterhead' | 'stationery';

type BusinessProductListPageProps = {
  category: string;
  errorLabel: string;
  title: string;
  description: string;
  defaultBg: string;
  previewKind: PreviewKind;
};

const previewClassByKind: Record<PreviewKind, string> = {
  'business-card': 'bg-white rounded-xl shadow-md w-full max-w-[160px] p-3 flex flex-col gap-1.5',
  flyer: 'bg-white rounded-xl shadow-md w-full max-w-[180px] p-4 flex flex-col gap-2',
  brochure: 'bg-white rounded-xl shadow-md w-full max-w-[200px] p-4 flex flex-col gap-2',
  poster: 'bg-white rounded-xl shadow-md w-full max-w-[140px] h-[180px] p-4 flex flex-col gap-3',
  letterhead: 'bg-white rounded-xl shadow-md w-full max-w-[160px] h-[200px] p-4 flex flex-col gap-2',
  stationery: 'bg-white rounded-xl shadow-md w-full max-w-[180px] p-4 flex flex-col gap-2',
};

const previewLinesByKind: Record<PreviewKind, React.ReactNode> = {
  'business-card': (
    <>
      <div className="h-1.5 rounded-full bg-gray-200 w-3/4" />
      <div className="h-1.5 rounded-full bg-gray-100 w-full" />
      <div className="h-1.5 rounded-full bg-gray-100 w-5/6" />
      <div className="h-1.5 rounded-full bg-gray-100 w-4/6 mt-1" />
    </>
  ),
  flyer: (
    <>
      <div className="h-2 rounded-full bg-gray-200 w-full" />
      <div className="h-2 rounded-full bg-gray-100 w-5/6" />
      <div className="h-2 rounded-full bg-gray-100 w-4/6" />
      <div className="h-1 rounded-full bg-gray-100 w-full mt-2" />
      <div className="h-1 rounded-full bg-gray-100 w-3/4" />
      <div className="h-1 rounded-full bg-gray-100 w-5/6" />
    </>
  ),
  brochure: (
    <>
      <div className="h-3 rounded-full bg-gray-200 w-full" />
      <div className="h-1.5 rounded-full bg-gray-100 w-5/6" />
      <div className="h-1.5 rounded-full bg-gray-100 w-4/6" />
      <div className="h-1 rounded-full bg-gray-100 w-full mt-2" />
      <div className="h-1 rounded-full bg-gray-100 w-3/4" />
      <div className="h-1 rounded-full bg-gray-100 w-5/6" />
      <div className="h-1 rounded-full bg-gray-100 w-2/3 mt-1" />
    </>
  ),
  poster: (
    <>
      <div className="h-4 rounded-full bg-gray-200 w-full" />
      <div className="h-2 rounded-full bg-gray-100 w-5/6" />
      <div className="h-2 rounded-full bg-gray-100 w-4/6" />
      <div className="flex-1 bg-gray-50 rounded-lg" />
      <div className="h-1.5 rounded-full bg-gray-100 w-3/4" />
    </>
  ),
  letterhead: (
    <>
      <div className="h-3 rounded-full bg-gray-200 w-2/3" />
      <div className="h-1 rounded-full bg-gray-100 w-1/2" />
      <div className="flex-1 mt-4" />
      <div className="h-1 rounded-full bg-gray-100 w-full" />
      <div className="h-1 rounded-full bg-gray-100 w-5/6" />
      <div className="h-1 rounded-full bg-gray-100 w-4/6" />
      <div className="mt-2 h-1 rounded-full bg-gray-100 w-3/4" />
    </>
  ),
  stationery: (
    <>
      <div className="h-2.5 rounded-full bg-gray-200 w-3/4" />
      <div className="h-1.5 rounded-full bg-gray-100 w-full" />
      <div className="h-1.5 rounded-full bg-gray-100 w-5/6" />
      <div className="h-8 bg-gray-50 rounded-lg mt-2" />
      <div className="h-1 rounded-full bg-gray-100 w-4/6" />
      <div className="h-1 rounded-full bg-gray-100 w-3/4" />
    </>
  ),
};

const BusinessProductListPage: React.FC<BusinessProductListPageProps> = ({
  category,
  errorLabel,
  title,
  description,
  defaultBg,
  previewKind,
}) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productService.getBusinessProducts({ category, limit: 12 });
        setProducts(response.data.products || []);
      } catch (err) {
        console.error(`Failed to fetch ${errorLabel}:`, err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, errorLabel]);

  if (loading) {
    return <PageLoadingSkeleton />;
  }

  return (
    <div style={{ backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <Navbar />
      <MarqueeBanner />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <button
            onClick={() => navigate('/business-printing')}
            className="flex items-center gap-2 text-sm font-semibold mb-4 hover:text-blue-600 transition"
            style={{ color: '#6b7280' }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Business Printing
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600">{description}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {products.map((product, index) => (
            <div
              key={product._id || index}
              className="bg-white rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition"
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}
              onClick={() => navigate('/print-config')}
            >
              <div
                className="relative flex items-center justify-center"
                style={{ height: '200px', backgroundColor: product.bg || defaultBg }}
              >
                <div className="flex items-center justify-center w-full h-full px-8">
                  <div className={previewClassByKind[previewKind]}>
                    {previewLinesByKind[previewKind]}
                  </div>
                </div>
                {product.badge && (
                  <div
                    className="absolute top-3 right-3 px-3 py-1 rounded-full text-white text-xs font-bold tracking-widest"
                    style={{ backgroundColor: '#111111' }}
                  >
                    {product.badge}
                  </div>
                )}
              </div>

              <div className="px-5 pt-4 pb-5">
                <h3 className="font-bold text-gray-900 mb-1.5" style={{ fontSize: '17px' }}>{product.name}</h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#6b7280' }}>{product.desc || product.description}</p>
                <div className="flex items-end justify-between">
                  <div>
                    {product.oldPrice && (
                      <p className="line-through text-xs mb-0.5" style={{ color: '#9ca3af' }}>{product.oldPrice}</p>
                    )}
                    <p className="font-bold text-gray-900" style={{ fontSize: '17px' }}>
                      Starting from {product.price || `â‚¹${product.basePrice}`}
                    </p>
                  </div>
                  <button
                    className="w-9 h-9 rounded-full flex items-center justify-center transition hover:bg-gray-200"
                    style={{ backgroundColor: '#f3f4f6' }}
                    onClick={e => { e.stopPropagation(); navigate('/print-config'); }}
                  >
                    <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BusinessProductListPage;
