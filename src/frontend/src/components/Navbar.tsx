import { Link, useRouter } from "@tanstack/react-router";
import { LayoutDashboard, Menu, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isLoggedIn, isLoggingIn, login, logout, principalText } = useAuth();
  const router = useRouter();
  const pathname = router.state.location.pathname;

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <header className="glass-nav sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[66px]">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group"
            data-ocid="nav.home_link"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                boxShadow: "0 0 16px rgba(34,197,94,0.4)",
              }}
            >
              <Zap className="w-4.5 h-4.5 text-[#071a10]" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-black font-display tracking-tight gradient-text">
                SristyX
              </span>
              <span className="text-[9px] font-semibold text-[#22c55e]/50 tracking-[0.15em] uppercase leading-none mt-0.5">
                Event Platform
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`nav.${link.label.toLowerCase()}_link`}
                className={`relative px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.to)
                    ? "text-[#4ade80]"
                    : "text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-white/[0.04]"
                }`}
              >
                {link.label}
                {isActive(link.to) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                    style={{ background: "#22c55e" }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              to="/dashboard"
              data-ocid="nav.dashboard_link"
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive("/dashboard")
                  ? "text-[#4ade80] bg-[#22c55e]/10"
                  : "text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-white/[0.04]"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>

            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                {principalText && (
                  <span
                    className="text-xs font-mono truncate max-w-[96px] px-2.5 py-1 rounded-md"
                    style={{
                      color: "#64748b",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    {principalText.slice(0, 5)}...{principalText.slice(-4)}
                  </span>
                )}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={logout}
                  data-ocid="nav.logout_button"
                  className="btn-secondary px-4 py-2 rounded-lg text-sm"
                >
                  Sign Out
                </motion.button>
              </div>
            ) : (
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={login}
                disabled={isLoggingIn}
                data-ocid="nav.login_button"
                className="btn-primary px-5 py-2.5 rounded-xl text-sm"
                style={{
                  background:
                    "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                  color: "#071a10",
                  fontWeight: 700,
                  boxShadow: "0 4px 20px rgba(34,197,94,0.35)",
                }}
              >
                {isLoggingIn ? "Signing in…" : "Sign In"}
              </motion.button>
            )}
          </div>

          {/* Mobile hamburger */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.93 }}
            className="md:hidden p-2.5 rounded-xl transition-all"
            style={{
              background: mobileOpen
                ? "rgba(34,197,94,0.1)"
                : "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: mobileOpen ? "#4ade80" : "#94a3b8",
            }}
            onClick={() => setMobileOpen((v) => !v)}
            data-ocid="nav.mobile_menu_button"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="md:hidden overflow-hidden"
            style={{
              borderTop: "1px solid rgba(34,197,94,0.1)",
              background: "rgba(8,13,26,0.98)",
              backdropFilter: "blur(24px)",
            }}
          >
            <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.to)
                        ? "text-[#4ade80] bg-[#22c55e]/10"
                        : "text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-white/[0.04]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.2 }}
              >
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-white/[0.04] transition-all"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              </motion.div>

              <div
                className="mt-3 pt-3"
                style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
              >
                {isLoggedIn ? (
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="w-full px-4 py-3 rounded-xl text-sm font-semibold btn-secondary"
                  >
                    Sign Out
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      login();
                      setMobileOpen(false);
                    }}
                    className="w-full px-4 py-3 rounded-xl text-sm font-bold"
                    style={{
                      background:
                        "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                      color: "#071a10",
                      boxShadow: "0 4px 16px rgba(34,197,94,0.3)",
                    }}
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
