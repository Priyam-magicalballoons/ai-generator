"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Code2,
  Image,
  Video,
  ImageIcon,
  Layers,
  History,
  FolderOpen,
  Settings,
  CreditCard,
  Sparkles,
  Search,
  Bell,
  User,
  Menu,
  X,
  ChevronLeft,
  LogOut,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: FileText, label: "Text Generator", path: "/dashboard/TextGenerator" },
  { icon: Code2, label: "Code Generator", path: "/dashboard/CodeGenerator" },
  { icon: Image, label: "Image Generator", path: "/dashboard/ImageGenerator" },
  { icon: Video, label: "Video Generator", path: "/dashboard/video" },
  { icon: ImageIcon, label: "Thumbnail Maker", path: "/dashboard/thumbnail" },
  { icon: Layers, label: "Poster Generator", path: "/dashboard/poster" },
  { divider: true } as any,
  { icon: History, label: "History", path: "/dashboard/history" },
  { icon: FolderOpen, label: "Saved Projects", path: "/dashboard/projects" },
  { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  { icon: CreditCard, label: "Billing", path: "/dashboard/billing" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          {(sidebarOpen || mobile) && (
            <span className="font-bold text-lg">OmniAI</span>
          )}
        </Link>
        {!mobile && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="shrink-0"
          >
            <ChevronLeft
              className={`w-4 h-4 transition-transform ${!sidebarOpen ? "rotate-180" : ""}`}
            />
          </Button>
        )}
      </div>

      {/* Credits */}
      {(sidebarOpen || mobile) && (
        <div className="mx-3 mt-4 p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-xs font-medium">Credits Remaining</span>
          </div>
          <div className="text-2xl font-bold">847</div>
          <div className="w-full h-1.5 rounded-full bg-secondary mt-2">
            <div className="w-[70%] h-full rounded-full bg-gradient-to-r from-primary to-accent" />
          </div>
        </div>
      )}

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto mt-2">
        {navItems.map((item, i) => {
          if ((item as any).divider) {
            return <div key={i} className="my-3 border-t border-border/50" />;
          }
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path!}
              onClick={() => mobile && setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                isActive
                  ? "bg-primary/15 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <item.icon
                className={`w-5 h-5 shrink-0 ${isActive ? "text-primary" : ""}`}
              />
              {(sidebarOpen || mobile) && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {(sidebarOpen || mobile) && (
        <div className="p-3 border-t border-border/50">
          <Link href="/">
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 text-muted-foreground"
            >
              <LogOut className="w-4 h-4" /> Log Out
            </Button>
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col border-r border-border/50 bg-card/50 transition-all duration-300 ${sidebarOpen ? "w-64" : "w-[72px]"}`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-background/80 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 w-72 z-50 bg-card border-r border-border lg:hidden"
              initial={{ x: -288 }}
              animate={{ x: 0 }}
              exit={{ x: -288 }}
              transition={{ type: "spring", damping: 25 }}
            >
              <SidebarContent mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 border-b border-border/50 flex items-center justify-between px-4 lg:px-6 bg-card/30 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary/50 border border-border/50 w-72">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search generators, history..."
                className="bg-transparent text-sm outline-none w-full text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent" />
            </Button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center cursor-pointer">
              <User className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
