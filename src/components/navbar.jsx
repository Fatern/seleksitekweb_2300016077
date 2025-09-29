function Navbar() {
  return (
    <header className="bg-red-500 text-white p-2 flex justify-between items-center">
      <h1 className="text-xl font-bold">TEKWEB TEST</h1>
      <nav>
        <ul className="flex items-center gap-4">
          <li><a href="#home" className="hover:underline">Home</a></li>
          <li><a href="#data" className="hover:underline">Data</a></li>
          <li><a href="#about" className="hover:underline">About</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
