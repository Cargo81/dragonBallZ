function Header() {
  return (
    <>
      <main className="bg-gray-500 w-screen">
        <div className="header flex items-center justify-center ">
          <img
            src="https://web.dragonball-api.com/images-compress/logo_dragonballapi.webp"
            alt="Header-img"
            className="m-5 transition-all transform duration-1000 hover:scale-105 ease-in-out cursor-pointer"
          />
        </div>
        <div className="header text-orange-400 text-4xl mt-0 hover:text-orange-500 cursor-pointer text-center font-mono font-bold pb-2">
          The Dragon Ball API
        </div>
      </main>
    </>
  );
}
export default Header;
