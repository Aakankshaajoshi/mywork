import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AccessibilityProvider } from "./context/AccessibilityContext";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import BraillePage from "./pages/BraillePage";
import SignLanguagePage from "./pages/SignLanguagePage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import MentalHealthPage from "./pages/MentalHealthPage";
import { AuthGuard } from "./components/auth/AuthGuard";
import LandingPage from "./pages/LandingPage";
import AccessibilitySidebar from "./components/AccessibilitySidebar";

/*
  AccessibleLayout — wraps any page that should have the sidebar.
  The sidebar mounts once here, so the AI engine keeps running
  across page navigations without resetting its collected data.
*/
function AccessibleLayout({ children }) {
  return (
    <>
      {children}
      <AccessibilitySidebar />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AccessibilityProvider>
        <BrowserRouter>
          <Routes>
            {/* Landing — sidebar optional; add <AccessibilitySidebar /> to LandingPage directly if wanted */}
            <Route path="/" element={<LandingPage />} />

            {/* Login — no sidebar needed */}
            <Route path="/login" element={<LoginPage />} />

            {/* All authenticated pages get the sidebar */}
            <Route
              path="/home"
              element={
                <AuthGuard>
                  <AccessibleLayout>
                    <HomePage />
                  </AccessibleLayout>
                </AuthGuard>
              }
            />
            <Route
              path="/braille"
              element={
                <AuthGuard>
                  <AccessibleLayout>
                    <BraillePage />
                  </AccessibleLayout>
                </AuthGuard>
              }
            />
            <Route
              path="/sign-language"
              element={
                <AuthGuard>
                  <AccessibleLayout>
                    <SignLanguagePage />
                  </AccessibleLayout>
                </AuthGuard>
              }
            />
            <Route
              path="/dashboard"
              element={
                <AuthGuard>
                  <AccessibleLayout>
                    <StudentDashboardPage />
                  </AccessibleLayout>
                </AuthGuard>
              }
            />
            <Route
              path="/mental-health"
              element={
                <AuthGuard>
                  <AccessibleLayout>
                    <MentalHealthPage />
                  </AccessibleLayout>
                </AuthGuard>
              }
            />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </AccessibilityProvider>
    </AuthProvider>
  );
}