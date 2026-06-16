export default function Footer() {
  return (
    <footer className="bg-gray-500 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold text-white-500 mb-4">
          NextGen Softworks
        </h3>

        <p className="text-black text-xl">
          Building modern software solutions for businesses worldwide.
        </p>

        <div className="border-t border-white mt-8 pt-8">
          <p className="text-black text-l">
            © {new Date().getFullYear()} NextGen Softworks. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}