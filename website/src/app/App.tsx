import CreateSecret from '@features/CreateSecret';
import { Routes, Route, HashRouter } from 'react-router-dom';
import { useConfig } from '@shared/hooks/useConfig';
import { useAuth } from '@shared/hooks/useAuth';
import Navbar from '@shared/components/Navbar';
import Prefetcher from '@features/display-secret/Prefetcher';
import StreamingUpload from '@features/StreamingUpload';
import ReadOnlyLanding from '@features/ReadOnlyLanding';
import LoginRequired from '@features/LoginRequired';

export default function App() {
  const { DISABLE_UPLOAD, READ_ONLY, REQUIRE_AUTH } = useConfig();
  const { isAuthenticated, loading: authLoading } = useAuth();
  return (
    <div className="min-h-screen bg-base-200 flex flex-col overflow-x-hidden">
      <HashRouter>
        <Navbar />

        <div className="w-full max-w-3xl mx-auto mb-auto px-4 py-12 sm:py-16">
          <div className="card bg-base-100 shadow-sm border border-base-300">
            <div className="card-body p-6 sm:p-10">
              <Routes>
                <Route
                  path="/"
                  element={
                    READ_ONLY ? (
                      <ReadOnlyLanding />
                    ) : REQUIRE_AUTH && !authLoading && !isAuthenticated ? (
                      <LoginRequired />
                    ) : (
                      <CreateSecret />
                    )
                  }
                />
                {READ_ONLY ? (
                  <Route path="/upload" element={<ReadOnlyLanding />} />
                ) : REQUIRE_AUTH && !authLoading && !isAuthenticated ? (
                  <Route path="/upload" element={<LoginRequired />} />
                ) : (
                  !DISABLE_UPLOAD && (
                    <Route path="/upload" element={<StreamingUpload />} />
                  )
                )}
                <Route
                  path="/:format/:key/:password"
                  element={<Prefetcher />}
                />
                <Route path="/:format/:key" element={<Prefetcher />} />
              </Routes>
            </div>
          </div>
        </div>
      </HashRouter>
    </div>
  );
}
