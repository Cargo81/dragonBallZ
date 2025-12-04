function Nav() {
  return (
    <>
      <nav className=" w-screen h-auto p-1 rounded-lg bg-white-300 border border-gray-200 shadow-lg shadow-gray-500/50  ">
        <div className="main flex items-center justify-between flex-wrap mask-left">
          <img
            src="https://web.dragonball-api.com/images-compress/android-icon-192x192.webp"
            alt="Dragon-Ball-img-logo"
            className="logo-img w-[50px] ml-1 object-cover transition-all transform duration-800 hover:scale-105 cursor-pointer"
          />
          <ul className="nav-container flex gap-30 ">
            <li>
              <a
                href="https://web.dragonball-api.com/documentation"
                className="text-gray-600 text-2xl font-bold hover:uppercase hover:text-orange-500 transition transform duration-1000 cursor-pointer"
              >
                Docs
              </a>
            </li>
            <li>
              <a
                href="https://web.dragonball-api.com/about "
                className="text-gray-600 text-2xl font-bold hover:uppercase hover:text-orange-500 transition transform duration-1000 cursor-pointer"
              >
                About
              </a>
            </li>
          </ul>
          <button className="bg-orange-400 hover:bg-orange-500 cursor-pointer px-[5px] rounded-md text-[#fff] font-medium uppercase font-sm">
            <a href="https://web.dragonball-api.com/support">Support Us</a>
          </button>
        </div>
      </nav>
    </>
  );
}
export default Nav;
