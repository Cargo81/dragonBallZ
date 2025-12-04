function MainCard({ img, name, race, maxKi, ki, affiliation, gender }) {
  return (
    <>
      <div className="cursor-pointer ">
        <div className="">
          <div className="bg-gray-200 rounded-t-xl">
            <img
              src={img}
              alt="Goku-image"
              srcset=""
              className="w-60 h-[400px] m-3 p-2 transition-all transform duration-100 hover:scale-120 ease-in-out"
            />
          </div>

          <div className="card-details text-sm leading-4 bg-gray-200 w-70 ">
            <div className="section px-3 bg-gray-700 transition duration-1000 transform hover:scale-105 hover:rounded-b-sm">
              <div className="goku_main py-1">
                <h2 className="Goku-head text-white text-2xl font-bold font-sans">
                  {name}
                </h2>
                <p className="Goku-para text-lg font-bold  text-yellow-600">
                  {race}-{gender}
                </p>
              </div>

              <div className="second_ py-1">
                <p className="Goku-head text-lg text-white font-semibold">
                  Base Kl:
                </p>
                <span className="Goku-para text-lg font-bold  text-yellow-600">
                  {ki}
                </span>
              </div>

              <div className="third_d py-1">
                <p className="text-lg text-white font-semibold">Total Kl:</p>
                <span className="text-lg font-bold  text-yellow-600">
                  {maxKi}
                </span>
              </div>

              <div className="fourth py-1">
                <p className="text-lg text-white font-semibold">Affiliation</p>
                <span className="text-lg font-bold  text-yellow-600">
                  {affiliation}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="container">
          <div className="card ">
            <img
              src={img}
              alt="Goku-image"
              srcset=""
              className="w-60 h-[400px] m-3 bg-gray-200 p-2 rounded-t-2xl transition duration-1000 transform hover:scale-105"
            />
  
            <div className="card-details text-sm leading-4 bg-gray-200 w-60 ml-3 ">
              <div className="section px-3 bg-gray-800 transition duration-1000 transform hover:scale-105 hover:rounded-b-sm">
                <div className="goku_main py-1">
                  <h2 className="Goku-head text-white text-2xl font-bold font-sans">
                    {name}
                  </h2>
                  <p className="Goku-para text-sm font-bold  text-yellow-600">
                    {race}-{gender}
                  </p>
                </div>
  
                <div className="second_ py-1">
                  <p className="Goku-head text-sm text-white font-semibold">
                    Base Kl:
                  </p>
                  <span className="Goku-para text-sm font-bold  text-yellow-600">
                    {ki}
                  </span>
                </div>
  
                <div className="third_d py-1">
                  <p className="text-sm text-white font-semibold">Total Kl:</p>
                  <span className="text-sm font-bold  text-yellow-600">
                    {maxKi}
                  </span>
                </div>
  
                <div className="fourth py-1">
                  <p className="text-sm text-white font-semibold">Affiliation</p>
                  <span className="text-sm font-bold  text-yellow-600">
                    {affiliation}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div> */}
    </>
  );
}
export default MainCard;
