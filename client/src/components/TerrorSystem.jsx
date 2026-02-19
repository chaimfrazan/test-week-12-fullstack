import { useEffect, useState } from "react";
import "../App.css";

function Home() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    search: "",
    iyear1: "",
    iyear2: "",
  });

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("http://localhost:3000/loadcsv");
        const jsonData = await res.json();
        const datab = jsonData.data;
        setData(datab);
      } catch (error) {
        console.log(error.message);
      }
    }
    loadData();
  }, []);

  function serviceSearch() {
    return data.filter((d) => {
      const search = d.country_txt === form.search;

      const year1 = d.iyear < form.iyear1;
      const year2 = d.iyear > form.iyear2;
      return search && year1 && year2;
    });
  }
  const filter = serviceSearch();
  return (
    <div>
      <header>
        <h1 className="header">Terror Data System</h1>
        <hr />
      </header>
      <section className="search">
        <p>Search</p>
        <input
          className="input"
          type="text"
          value={form.search}
          onChange={(e) => {
            setForm((form) => ({ ...form, search: e.target.value }));
          }}
        />
        <p>year {">"}</p>
        <input
          className="input"
          value={form.iyear1}
          onChange={(e) => {
            setForm((form) => ({ ...form, iyear1: e.target.value }));
          }}
        />
        <p>year {"<"}</p>
        <input
          className="input"
          type="text"
          value={form.iyear2}
          onChange={(e) => {
            setForm((form) => ({ ...form, iyear2: e.target.value }));
          }}
        />
        <button className="submit" type="submit" onClick={serviceSearch}>
          Filter
        </button>
      </section>
      <hr />
      <div className="block1">
        <h2>eventid</h2>
        <h2>year</h2>
        <h2>country</h2>
        <h2>city</h2>
        <h2>attack type</h2>
        <h2>motive</h2>
      </div>

      <div className="block">
        {filter.map((d, i) => (
          <div className="block1" key={i}>
            <p>{d.eventid}</p>
            <p>{d.iyear}</p>
            <p>{d.country_txt}</p>
            <p>{d.city}</p>
            <p>{d.attacktype1_txt}</p>
            <p>{d.motive}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
