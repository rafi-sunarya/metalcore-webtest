export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07090d] px-8 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold tracking-widest">
            METAL<span className="text-orange-500">CORE</span>
          </h2>

          <p className="mt-4 max-w-md text-gray-400">
            Premium aluminium and steel solutions for modern architectural,
            industrial, and mechanical applications.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Navigation</h3>
          <div className="mt-4 flex flex-col gap-3 text-gray-400">
            <a href="#home" className="hover:text-orange-400">Home</a>
            <a href="#products" className="hover:text-orange-400">Products</a>
            <a href="#applications" className="hover:text-orange-400">Applications</a>
            <a href="#contact" className="hover:text-orange-400">Contact</a>
          </div>
        </div>

        <div id="contact">
          <h3 className="font-semibold">Contact</h3>
          <div className="mt-4 flex flex-col gap-3 text-gray-400">
            <p>Jakarta, Indonesia</p>
            <p>info@metalcore.com</p>
            <p>+62 812 0000 0000</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-gray-500 md:flex-row">
        <p>© 2026 METALCORE. All rights reserved.</p>
        <p>Designed for Web Design Test.</p>
      </div>
    </footer>
  );
}