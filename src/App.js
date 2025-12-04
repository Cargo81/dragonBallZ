import Nav from "./Nav.jsx";
import Header from "./Header.jsx";
// import Card from "./Card.jsx";
import MainCard from "./MainCard.jsx";
import { useState, useEffect } from "react";
function App() {
  const [dbz, setDbz] = useState([]);

  function userData() {
    let url = "https://dragonball-api.com/api/characters?limit=100";
    fetch(url)
      .then((e) => e.json())
      .then((e) => setDbz(e.items))
      .then((e) => {
        console.log(e);
      });
  }

  useEffect(() => {
    userData();
  }, []);
  return (
    <>
      <Nav />
      <Header />

      <div className="flex justify-around items-center flex-wrap m-10 gap-2">
        {dbz?.map((e) => {
          return (
            <>
              <MainCard
                img={e?.image}
                name={e?.name}
                race={e?.race}
                maxKi={e?.maxKi}
                ki={e?.ki}
                affiliation={e?.affiliation}
                gender={e?.gender}
              />
            </>
          );
        })}
      </div>
    </>
  );
}

export default App;
