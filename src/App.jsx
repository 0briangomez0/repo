import Navbar from './Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, reset } from './features/counterSlice';
import { useState, useRef, useReducer, useEffect } from 'react';
import Usuario from './Usuario';
import './App.css';

function Counter() {
  // useState demo
  const [count, setCount] = useState(0);
  return (
    <div className="card demo-card">
      <h3>UseState: Contador</h3>
      <p>Valor: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// useReducer demo (manejo de estado complejo)
function reducer(state, action) {
  switch(action.type) {
    case 'add': return { ...state, items: [...state.items, action.payload] };
    case 'remove': return { ...state, items: state.items.filter((_,i)=>i!==action.index) };
    default: return state;
  }
}

function ReducerDemo() {
  const [state, dispatch] = useReducer(reducer, { items: ['Tarea 1'] });
  const inputRef = useRef();
  return (
    <div className="card demo-card">
      <h3>useReducer: Lista</h3>
      <ul>
        {state.items.map((it, i) => <li key={i}>{it} <button onClick={() => dispatch({type:'remove', index:i})}>X</button></li>)}
      </ul>
      <input ref={inputRef} placeholder="Nueva tarea" />
      <button onClick={() => { if(inputRef.current.value.trim()){ dispatch({type:'add', payload:inputRef.current.value.trim()}); inputRef.current.value=''; }}}>Agregar</button>
    </div>
  );
}

function FormDemo() {
  // Formulario, eventos, validación simple
  const [form, setForm] = useState({ nombre: '', email: '', acepto: false });
  const [mensaje, setMensaje] = useState('');

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    // validaciones: if, regex
    if(!form.nombre || !form.email) {
      setMensaje('Completa nombre y email');
      return;
    }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      setMensaje('Email inválido');
      return;
    }
    setMensaje('Formulario enviado correctamente!');
  }

  return (
    <div className="card demo-card">
      <h3>Formulario</h3>
      <form onSubmit={handleSubmit} className="demo-form">
        <label>Nombre: <input name="nombre" value={form.nombre} onChange={handleChange} /></label>
        <label>Email: <input name="email" value={form.email} onChange={handleChange} /></label>
        <label><input type="checkbox" name="acepto" checked={form.acepto} onChange={handleChange} /> Acepto términos</label>
        <button type="submit">Enviar</button>
      </form>
      <p className="mensaje">{mensaje}</p>
    </div>
  );
}

function CanvasDemo() {
  const canvasRef = useRef();
  useEffect(() => {
    const c = canvasRef.current;
    if(!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#eee';
    ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle = '#0066cc';
    ctx.beginPath();
    ctx.arc(75,75,50,0,Math.PI*2);
    ctx.fill();
  }, []);
  return (
    <div className="card demo-card">
      <h3>Canvas</h3>
      <canvas ref={canvasRef} width="200" height="150" />
    </div>
  );
}

function App() {
  // Lista de usuarios (arrays, map)
  const usuarios = [
    { id: 1, nombre: "Juan", edad: 25, email: "juan@mail.com" },
    { id: 2, nombre: "María", edad: 30, email: "maria@mail.com" },
    { id: 3, nombre: "Pedro", edad: 22, email: "pedro@mail.com" }
  ];

  return (
    <div className="app-root">\n      <Navbar />
      <header className="site-header">
        <h1>Proyecto Final - DEMO</h1>
        <p className="lead">Ejemplos de HTML, CSS, selectores, pseudo-clases, flexbox, grid, animaciones, formularios, JS y React.</p>
      </header>

      <main className="container-grid">
        <section className="panel">
          <h2>HTML & Estructura</h2>
          <p>Etiquetas semánticas: &lt;header&gt;, &lt;main&gt;, &lt;section&gt;, &lt;footer&gt;.</p>
          <table className="demo-table">
            <thead><tr><th>Nombre</th><th>Edad</th><th>Email</th></tr></thead>
            <tbody>
              {usuarios.map(u => <tr key={u.id}><td>{u.nombre}</td><td>{u.edad}</td><td>{u.email}</td></tr>)}
            </tbody>
          </table>
        
<div className="card demo-card">
  <h4>Redux Toolkit - contador global</h4>
  <ReduxCounter />
</div>

        </section>

        <section className="panel selectors-demo">
          <h2>Selectores y Pseudo</h2>
          <p className="muted">Clase, ID, elemento, <span className="important">:hover</span>, <span className="after-demo">pseudo-elemento ::after</span>.</p>
          <div className="flex-demo">
            <div className="box">Flex 1</div>
            <div className="box special">Flex 2</div>
            <div className="box">Flex 3</div>
          </div>
        </section>

        <section className="panel">
          <h2>Animaciones (keyframes)</h2>
          <div className="anim-circle">Anim</div>
        </section>

        <section className="panel">
          <h2>Formularios y Validación</h2>
          <FormDemo />
        </section>

        <section className="panel">
          <h2 id="react">JS y React</h2>
          <Counter />
          <ReducerDemo />
          <CanvasDemo />
        </section>

        <section className="panel">
          <h2>DOM y Eventos</h2>
          <p>Puedes ver tarjetas de usuario creadas desde componentes:</p>
          <div className="usuarios-container">
            {usuarios.map((u) => (
              <Usuario 
                key={u.id}
                nombre={u.nombre}
                edad={u.edad}
                email={u.email}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Proyecto final - integrado por funcionalidades vistas en el curso.</p>
      </footer>
    </div>
  );
}

function ReduxCounter() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div style={{display:'flex', gap:8, alignItems:'center'}}>
      <button className="btn btn-sm btn-outline-primary" onClick={() => dispatch(decrement())}>-</button>
      <strong>{value}</strong>
      <button className="btn btn-sm btn-outline-primary" onClick={() => dispatch(increment())}>+</button>
      <button className="btn btn-sm btn-secondary" onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}

export default App;
