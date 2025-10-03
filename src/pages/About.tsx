import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { BookOpen, Shield, Sparkles, Users } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-center bg-gradient-primary bg-clip-text text-transparent animate-fade-up">
            About Notes Anything
          </h1>
          <p className="text-xl text-muted-foreground text-center mb-12 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Your personal space for capturing ideas, thoughts, and organizing your digital life
          </p>

          <Card className="p-8 mb-8 shadow-card bg-gradient-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Notes Anything was created with a simple goal: to provide everyone with a beautiful, secure, and easy-to-use note-taking experience. We believe that capturing your thoughts should be effortless, and accessing them should be instant.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              In a world filled with complex productivity tools, we wanted to build something that stays out of your way and lets you focus on what matters most - your ideas.
            </p>
          </Card>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 shadow-card bg-gradient-card hover:shadow-purple transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Privacy First</h3>
              <p className="text-muted-foreground">
                Your notes are encrypted and stored securely. Only you have access to your content - we can't read your notes, and we never will.
              </p>
            </Card>

            <Card className="p-6 shadow-card bg-gradient-card hover:shadow-purple transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Simple & Beautiful</h3>
              <p className="text-muted-foreground">
                We've designed every pixel with care. A clean interface means you can focus on your writing without distractions.
              </p>
            </Card>

            <Card className="p-6 shadow-card bg-gradient-card hover:shadow-purple transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rich Formatting</h3>
              <p className="text-muted-foreground">
                Express yourself with rich text formatting, lists, checkboxes, and more. Your notes, your way.
              </p>
            </Card>

            <Card className="p-6 shadow-card bg-gradient-card hover:shadow-purple transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Made for Everyone</h3>
              <p className="text-muted-foreground">
                Whether you're a student, professional, or creative - Notes Anything adapts to your workflow.
              </p>
            </Card>
          </div>

          <Card className="p-8 shadow-card bg-gradient-card text-center animate-fade-in" style={{ animationDelay: "0.7s" }}>
            <h2 className="text-2xl font-bold mb-4">Join Thousands of Happy Users</h2>
            <p className="text-muted-foreground mb-4">
              Start your journey with Notes Anything today and experience the joy of effortless note-taking.
            </p>
            <p className="text-sm text-muted-foreground">
              Built with ❤️ for people who love to capture ideas
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
