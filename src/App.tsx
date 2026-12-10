import { lazy, Suspense, useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { LangProvider, useLang } from "./lib/i18n";
import SmoothScroll from "./components/SmoothScroll";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";

// Everything except Home is split out so the first load only ships what the hero needs.
const loaders = {
  services: () => import("./pages/Services"),
  projects: () => import("./pages/Projects"),
  about: () => import("./pages/About"),
  contact: () => import("./pages/Contact"),
  notFound: () => import("./pages/NotFound"),
};
const Services = lazy(loaders.services);
const Projects = lazy(loaders.projects);
const About = lazy(loaders.about);
const Contact = lazy(loaders.contact);
const NotFound = lazy(loaders.notFound);

function Guarded() {
  const { t } = useLang();
  const { pathname } = useLocation();
  // Warm the other pages once the browser is idle, so clicking the menu feels instant.
  useEffect(() => {
    const warm = () => { loaders.services(); loaders.projects(); loaders.about(); loaders.contact(); };
    const w = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(warm, { timeout: 4000 });
    else setTimeout(warm, 2500);
  }, []);
  return (
    <ErrorBoundary resetKey={pathname} title={t.error.title} body={t.error.body} reload={t.error.reload}>
      <Suspense fallback={<div className="min-h-[100svh] bg-ink" aria-hidden />}>
        <Outlet />
      </Suspense>
    </ErrorBoundary>
  );
}

function Shell() {
  return (
    <LangProvider>
      <SmoothScroll />
      <Header />
      <main id="main"><Guarded /></main>
      <Footer />
      <FloatingContact />
    </LangProvider>
  );
}

function RootRedirect() {
  let l = "en";
  try { l = localStorage.getItem("lang") || (navigator.language?.toLowerCase().startsWith("ar") ? "ar" : "en"); } catch { /* ignore */ }
  return <Navigate to={`/${l === "ar" ? "ar" : "en"}`} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/:lang" element={<Shell />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/*" element={<Navigate to="../services" replace />} />
        <Route path="projects" element={<Projects />} />
        <Route path="gallery" element={<Navigate to="../projects" replace />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
}
