import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/Layout";

// Lazy imports for pages
import { Suspense, lazy, useEffect } from "react";
import LoadingSpinner from "./components/LoadingSpinner";
import { useInitSeedData } from "./hooks/useEvents";

// Bump this version to force re-seed when event data changes
const SEED_KEY = "sristry-seeded-v3";

const HomePage = lazy(() => import("./pages/Home"));
const EventsPage = lazy(() => import("./pages/Events"));
const RegisterPage = lazy(() => import("./pages/Register"));
const DashboardPage = lazy(() => import("./pages/Dashboard"));
const AboutPage = lazy(() => import("./pages/About"));
const ContactPage = lazy(() => import("./pages/Contact"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="lg" />
    </div>
  );
}

/** Runs once at app startup regardless of which page the user lands on. */
function SeedInitializer() {
  const { mutate: initSeedData } = useInitSeedData();

  useEffect(() => {
    if (localStorage.getItem(SEED_KEY)) return;
    // Retry up to 5 times with exponential backoff if actor is not ready
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tryInit = () => {
      attempts++;
      initSeedData(undefined, {
        onSuccess: () => localStorage.setItem(SEED_KEY, "1"),
        onError: () => {
          if (attempts < 5) {
            timer = setTimeout(tryInit, attempts * 1000);
          }
        },
      });
    };
    tryInit();
    return () => clearTimeout(timer);
  }, [initSeedData]);

  return null;
}

// Root route with Layout
const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <SeedInitializer />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/events",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <EventsPage />
    </Suspense>
  ),
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/events/$eventId/register",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <RegisterPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AboutPage />
    </Suspense>
  ),
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ContactPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  eventsRoute,
  registerRoute,
  dashboardRoute,
  aboutRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
