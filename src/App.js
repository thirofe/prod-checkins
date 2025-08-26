import React, { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState(null);
  const [checkins, setCheckins] = useState([]);
  const [showCheckinForm, setShowCheckinForm] = useState(false);
  const [newCheckin, setNewCheckin] = useState({
    title: "",
    description: "",
    media: null,
    date: new Date().toISOString(),
    activity: "",
    startTime: "",
    duration: "",
  });
  const [activities, setActivities] = useState([]);
  const [editingActivity, setEditingActivity] = useState(null);

  // carregar dados
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedCheckins = localStorage.getItem("checkins");
    const storedActivities = localStorage.getItem("activities");
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedCheckins) setCheckins(JSON.parse(storedCheckins));
    if (storedActivities) setActivities(JSON.parse(storedActivities));
  }, []);

  // salvar dados
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("checkins", JSON.stringify(checkins));
  }, [checkins]);

  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(activities));
  }, [activities]);

  // cadastrar usuário
  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.files[0]
      ? URL.createObjectURL(e.target.photo.files[0])
      : null;
    setUser({ name, photo, points: 0 });
  };

  // check-in
  const handleCheckinSubmit = () => {
    if (!newCheckin.title || !newCheckin.activity) {
      alert("Preencha pelo menos título e atividade!");
      return;
    }

    const updatedCheckins = [
      {
        ...newCheckin,
        id: Date.now(),
      },
      ...checkins,
    ];

    setCheckins(updatedCheckins);
    setUser({ ...user, points: user.points + 10 });
    setShowCheckinForm(false);

    setNewCheckin({
      title: "",
      description: "",
      media: null,
      date: new Date().toISOString(),
      activity: "",
      startTime: "",
      duration: "",
    });
  };

  // upload imagem
  const handleMediaUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const mediaUrl = URL.createObjectURL(file);
      setNewCheckin({ ...newCheckin, media: mediaUrl });
    }
  };

  // atividades
  const addActivity = () => {
    const name = prompt("Digite o nome da nova atividade:");
    if (name) {
      setActivities([...activities, { id: Date.now(), name }]);
    }
  };

  const editActivity = (id) => {
    const name = prompt("Edite o nome da atividade:");
    if (name) {
      setActivities(
        activities.map((a) => (a.id === id ? { ...a, name } : a))
      );
    }
  };

  const removeActivity = (id) => {
    if (window.confirm("Tem certeza que deseja remover esta atividade?")) {
      setActivities(activities.filter((a) => a.id !== id));
    }
  };

  // resetar usuário
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Cadastro</h1>
        <form onSubmit={handleRegister}>
          <input type="text" name="name" placeholder="Seu nome" required />
          <input type="file" name="photo" accept="image/*" />
          <button type="submit">Entrar</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      {/* topo */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Desafio Produtividade</h1>
        <button onClick={handleLogout}>Sair</button>
      </div>

      <img
        src="https://picsum.photos/800/200"
        alt="Capa"
        style={{ width: "100%", borderRadius: 10, marginBottom: 20 }}
      />

      <div style={{ display: "flex", justifyContent: "space-around" }}>
        <div style={{ textAlign: "center" }}>
          <img
            src={user.photo}
            alt="Você"
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <p>{user.name}</p>
          <p>{user.points} pts</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <img
            src="https://picsum.photos/60"
            alt="Líder"
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <p>Líder</p>
          <p>{Math.max(user.points + 20, 50)} pts</p>
        </div>
      </div>

      {/* lista de checkins */}
      <h2 style={{ textAlign: "center", marginTop: 30 }}>Hoje</h2>
      {checkins.length === 0 && <p>Nenhum check-in ainda.</p>}
      {checkins.map((c) => (
        <div
          key={c.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: 10,
            padding: 10,
            margin: "10px 0",
          }}
        >
          <h3>{c.title}</h3>
          <p>{c.description}</p>
          <p>
            <b>Atividade:</b> {c.activity}
          </p>
          {c.startTime && (
            <p>
              <b>Início:</b> {c.startTime} | <b>Duração:</b> {c.duration}
            </p>
          )}
          {c.media && (
            <img
              src={c.media}
              alt="Midia"
              style={{ maxWidth: "100%", borderRadius: 8 }}
            />
          )}
        </div>
      ))}

      {/* botão flutuante */}
      <button
        onClick={() => setShowCheckinForm(true)}
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          width: 60,
          height: 60,
          borderRadius: "50%",
          backgroundColor: "#007bff",
          color: "white",
          fontSize: 24,
          border: "none",
        }}
      >
        +
      </button>

      {/* formulário checkin */}
      {showCheckinForm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "white",
            padding: 20,
            overflowY: "auto",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button onClick={() => setShowCheckinForm(false)}>{"<"}</button>
            <h2>Novo Check-in</h2>
            <button onClick={handleCheckinSubmit}>Postar</button>
          </div>

          <input
            type="text"
            placeholder="Título"
            value={newCheckin.title}
            onChange={(e) =>
              setNewCheckin({ ...newCheckin, title: e.target.value })
            }
          />
          <textarea
            placeholder="Descrição (opcional)"
            value={newCheckin.description}
            onChange={(e) =>
              setNewCheckin({ ...newCheckin, description: e.target.value })
            }
          />
          <input type="file" accept="image/*" onChange={handleMediaUpload} />
          <input
            type="datetime-local"
            value={newCheckin.date.slice(0, 16)}
            onChange={(e) =>
              setNewCheckin({ ...newCheckin, date: e.target.value })
            }
          />

          <h3>Atividades</h3>
          <ul>
            {activities.map((a) => (
              <li key={a.id}>
                <button
                  onClick={() => setNewCheckin({ ...newCheckin, activity: a.name })}
                >
                  {a.name}
                </button>
                <button onClick={() => editActivity(a.id)}>✏️</button>
                <button onClick={() => removeActivity(a.id)}>🗑️</button>
              </li>
            ))}
          </ul>
          <button onClick={addActivity}>+ Adicionar atividade</button>

          <input
            type="time"
            value={newCheckin.startTime}
            onChange={(e) =>
              setNewCheckin({ ...newCheckin, startTime: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Duração (min ou horas)"
            value={newCheckin.duration}
            onChange={(e) =>
              setNewCheckin({ ...newCheckin, duration: e.target.value })
            }
          />
        </div>
      )}
    </div>
  );
}

export default App;
