import React, { useState } from "react";
import "./App.css";

function App() {
  const [newTitle, setNewTitle] = useState("");
  const [wantToWatch, setWantToWatch] = useState([
    { id: 1, title: "Inception" },
    { id: 2, title: "Interstellar" },
  ]);
  const [watched, setWatched] = useState([
    { id: 3, title: "The Matrix" },
  ]);

  const addMovie = () => {
    const title = newTitle.trim();
    if (!title) return;
    const movie = {
      id: Date.now(),
      title,
    };
    setWantToWatch([...wantToWatch, movie]);
    setNewTitle("");
  };

  const moveToWatched = (id) => {
    const movie = wantToWatch.find((m) => m.id === id);
    if (!movie) return;
    setWantToWatch(wantToWatch.filter((m) => m.id !== id));
    setWatched([...watched, movie]);
  };

  const moveToWant = (id) => {
    const movie = watched.find((m) => m.id === id);
    if (!movie) return;
    setWatched(watched.filter((m) => m.id !== id));
    setWantToWatch([...wantToWatch, movie]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addMovie();
    }
  };

  return (
    <div className="app">
      <h1>Список фильмов</h1>

      <div className="add-form">
        <input
          type="text"
          placeholder="Название фильма..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addMovie}>Добавить</button>
      </div>

      <div className="lists">
        <div className="list">
          <h2>Хочу посмотреть</h2>
          {wantToWatch.length === 0 && <p>Список пуст</p>}
          <ul>
            {wantToWatch.map((movie) => (
              <li key={movie.id}>
                {movie.title}
                <button onClick={() => moveToWatched(movie.id)}>
                  Посмотрено
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="list">
          <h2>Посмотрено</h2>
          {watched.length === 0 && <p>Пока ничего не посмотрено</p>}
          <ul>
            {watched.map((movie) => (
              <li key={movie.id}>
                {movie.title}
                <button onClick={() => moveToWant(movie.id)}>
                  Хочу пересмотреть
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;