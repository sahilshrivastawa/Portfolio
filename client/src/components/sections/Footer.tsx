export function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 bg-background text-center text-sm text-muted-foreground">
      <div className="container mx-auto px-6">
        <p>&copy; {new Date().getFullYear()} Sahil Kumar. All rights reserved.</p>
        <p className="mt-2 text-xs">Software Engineer · Noida, India</p>
      </div>
    </footer>
  );
}
