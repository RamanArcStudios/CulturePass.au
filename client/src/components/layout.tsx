import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Home, Calendar, MapPin, Ticket, User, LogOut, Menu, LayoutDashboard, Search, Compass } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logoutMutation } = useAuth();
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Events", icon: Compass },
    { href: "/my-tickets", label: "My Tickets", icon: Ticket, auth: true },
  ];

  const mobileNavItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/my-tickets", label: "Tickets", icon: Ticket, auth: true },
    { href: "/auth", label: "Profile", icon: User, hideWhenAuth: false },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pb-16 md:pb-0">
      {/* Desktop Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" data-testid="header">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2" data-testid="link-home">
              <span className="text-xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                CulturePass
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6" data-testid="nav-desktop">
              {navItems.map((item) => {
                if (item.auth && !user) return null;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-sm font-medium transition-colors ${
                      location === item.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid={`link-nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                {(user.role === "admin" || user.role === "organization") && (
                  <Link href={user.role === "admin" ? "/admin" : "/dashboard"}>
                    <Button variant="outline" size="sm" className="hidden md:flex gap-2" data-testid="button-dashboard">
                      <LayoutDashboard className="h-4 w-4" />
                      {user.role === "admin" ? "Admin" : "Dashboard"}
                    </Button>
                  </Link>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-9 w-9 rounded-full" data-testid="button-user-menu">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={`https://avatar.vercel.sh/${user.username}`} alt={user.username} />
                        <AvatarFallback>{user.username.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">{user.username}</p>
                        <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <Link href="/my-tickets">
                      <DropdownMenuItem className="cursor-pointer" data-testid="menu-my-tickets">
                        <Ticket className="mr-2 h-4 w-4" />
                        My Tickets
                      </DropdownMenuItem>
                    </Link>
                    {(user.role === "organization" || user.role === "admin") && (
                      <Link href={user.role === "admin" ? "/admin" : "/dashboard"}>
                        <DropdownMenuItem className="cursor-pointer" data-testid="menu-dashboard">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          Dashboard
                        </DropdownMenuItem>
                      </Link>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => logoutMutation.mutate()}
                      className="cursor-pointer text-destructive focus:text-destructive"
                      data-testid="menu-logout"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/auth">
                  <Button variant="ghost" size="sm" data-testid="button-login">Log in</Button>
                </Link>
                <Link href="/auth?tab=register">
                  <Button size="sm" className="bg-foreground text-background" data-testid="button-signup">Sign up</Button>
                </Link>
              </div>
            )}

            <div className="md:hidden">
              <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right">
                  <div className="flex flex-col gap-4 mt-8">
                    {navItems.map((item) => {
                      if (item.auth && !user) return null;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-sm font-medium text-muted-foreground"
                          onClick={() => setIsMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                    {user && (user.role === "admin" || user.role === "organization") && (
                      <Link
                        href={user.role === "admin" ? "/admin" : "/dashboard"}
                        className="text-sm font-medium text-muted-foreground"
                        onClick={() => setIsMobileOpen(false)}
                      >
                        {user.role === "admin" ? "Admin Panel" : "Organizer Dashboard"}
                      </Link>
                    )}
                    {!user && (
                      <Link href="/auth" className="text-sm font-medium text-primary" onClick={() => setIsMobileOpen(false)}>
                        Log In / Sign Up
                      </Link>
                    )}
                    {user && (
                      <button
                        onClick={() => { logoutMutation.mutate(); setIsMobileOpen(false); }}
                        className="text-sm font-medium text-destructive text-left"
                      >
                        Log Out
                      </button>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer (desktop only) */}
      <footer className="hidden md:block border-t py-8 mt-8" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <span className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>CulturePass</span>
              <p className="text-xs text-muted-foreground mt-1">
                Connecting cultures. Building belonging. Worldwide.
              </p>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">About</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t z-50 safe-bottom" data-testid="nav-mobile-bottom">
        <div className="flex items-center justify-around h-16">
          <Link href="/">
            <button className={`flex flex-col items-center gap-1 py-2 px-4 ${location === "/" ? "text-foreground" : "text-muted-foreground"}`} data-testid="mobile-nav-home">
              <Home className="h-5 w-5" />
              <span className="text-[10px] font-medium">Home</span>
            </button>
          </Link>
          <Link href="/">
            <button className="flex flex-col items-center gap-1 py-2 px-4 text-muted-foreground" data-testid="mobile-nav-explore">
              <Search className="h-5 w-5" />
              <span className="text-[10px] font-medium">Explore</span>
            </button>
          </Link>
          <Link href="/my-tickets">
            <button className={`flex flex-col items-center gap-1 py-2 px-4 ${location === "/my-tickets" ? "text-foreground" : "text-muted-foreground"}`} data-testid="mobile-nav-tickets">
              <Ticket className="h-5 w-5" />
              <span className="text-[10px] font-medium">Tickets</span>
            </button>
          </Link>
          <Link href={user ? "/my-tickets" : "/auth"}>
            <button className="flex flex-col items-center gap-1 py-2 px-4 text-muted-foreground" data-testid="mobile-nav-profile">
              <User className="h-5 w-5" />
              <span className="text-[10px] font-medium">{user ? user.username.slice(0, 6) : "Login"}</span>
            </button>
          </Link>
        </div>
      </nav>
    </div>
  );
}
