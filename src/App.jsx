import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./components/pages/Home";
import ProductsPage from "./components/pages/ProductsPage";
import CursorGlow from "./components/CursorGlow";
import ApplicationsPage from "./components/pages/ApplicationsPage";
import PropTypes from "prop-types";

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -30, filter: "blur(10px)" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

PageTransition.propTypes = {
  children: PropTypes.node.isRequired,
};

export default function App() {
  const location = useLocation();

  return (
    <>
      <CursorGlow />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />

          <Route
            path="/products"
            element={
              <PageTransition>
                <ProductsPage />
              </PageTransition>
            }
          />

          <Route
            path="/applications"
            element={
              <PageTransition>
                <ApplicationsPage />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
}
