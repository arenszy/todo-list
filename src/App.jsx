import { useState } from "react";

import "./App.css";

function App() {
  const [tugas, setTugas] = useState([]);
  const [ketikan, setKetikan] = useState("");

  const tambahTugas = () => {
    if (ketikan.trim() === "") {
      alert("Ketika sesuatu terlebih dahulu, tugas tidak boleh kosong");
      return;
    } else {
      setTugas([...tugas, ketikan.trim()]);
      setKetikan("");
    }
  };

  const hapusTugas = (index) => {
    const tugasTersisa = tugas.filter((item, indexTugas) => {
      return index !== indexTugas;
    });

    setTugas(tugasTersisa);
  };

  const hapusSemuaTugas = ()=>{
    setTugas([]);
    setKetikan("");
  }

  return (
    <div
     className="container"
    >

      <h2>Aplikasi Todo List</h2>

    <div
    className="input-group"
    >
  <input
    type="text"
    value={ketikan}
    onChange={(event) => {
      setKetikan(event.target.value);
    }}
  />

  <button className="btn-add" onClick={tambahTugas}>Tambah</button>
</div>

<ul>
  {tugas.map((item, index) => {
    return (
      <li key={index}>
        {item}

        <button className="btn-delete" onClick={() => hapusTugas(index)}>
          Hapus
        </button>
      </li>
    );
  })}
</ul>

{tugas.length > 0 && (<button className="btn-delete" onClick={hapusSemuaTugas}>
          Hapus Semua
        </button>)}
      
    </div>
  );
}

export default App;
