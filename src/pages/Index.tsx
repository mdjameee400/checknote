import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Lock, Cloud, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

const Index = () => {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-up">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Notes Anything
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Your personal, secure space to capture thoughts, ideas, and organize your life with rich text formatting
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {session ? (
              <Link to="/dashboard">
                <Button variant="hero" size="lg">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Open My Notes
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="hero" size="lg">
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline" size="lg">
                    Learn More
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background/50">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Powerful Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-xl bg-gradient-card border border-border shadow-card hover:shadow-purple transition-all duration-300 hover:scale-105 animate-fade-in">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rich Text Editor</h3>
              <p className="text-muted-foreground">
                Format your notes with bold, italic, underline, lists, and checkboxes
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-card border border-border shadow-card hover:shadow-purple transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Private & Secure</h3>
              <p className="text-muted-foreground">
                Your notes are encrypted and only accessible by you with Google authentication
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-card border border-border shadow-card hover:shadow-purple transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Cloud className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cloud Sync</h3>
              <p className="text-muted-foreground">
                Access your notes from anywhere, automatically synced across all devices
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-card border border-border shadow-card hover:shadow-purple transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Instant saving and loading with real-time updates as you type
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto p-12 rounded-2xl bg-gradient-card border border-border shadow-purple">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to start organizing your thoughts?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Sign up now and get unlimited notes with rich formatting
            </p>
            <Link to="/auth">
              <Button variant="hero" size="lg">
                Start Taking Notes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-background/50">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 Notes Anything. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
