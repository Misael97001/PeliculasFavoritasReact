import { useState } from 'react'

// ─── Parte 2 — Componente Pelicula con prop titulo ───────────────────────────

function Pelicula({ titulo }) {

  // ─── Parte 3 — Estado con useState ────────────────────────────────────────
  const [esFavorita, setEsFavorita] = useState(false)

  return (
    <div
      onClick={() => setEsFavorita(!esFavorita)}
      style={{
        position: 'relative',
        background: esFavorita
          ? 'linear-gradient(135deg, #1c1208 0%, #2a1a0a 100%)'
          : 'linear-gradient(135deg, #1a1a1a 0%, #141414 100%)',
        border: `1px solid ${esFavorita ? '#D85A30' : '#2a2a2a'}`,
        borderRadius: '16px',
        padding: '1.1rem 1.25rem',
        color: '#ffffff',
        fontSize: '1rem',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.25s ease',
        marginBottom: '12px',
        overflow: 'hidden',
      }}
    >
      {/* Barra de acento izquierda cuando es favorita */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '3px',
        background: esFavorita ? '#D85A30' : 'transparent',
        borderRadius: '16px 0 0 16px',
        transition: 'background 0.25s',
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '8px' }}>
        {/* Ícono de película */}
        <span style={{ fontSize: '1.4rem', opacity: esFavorita ? 1 : 0.3 }}>🎬</span>
        <div>
          <div style={{
            fontWeight: 500,
            fontSize: '0.95rem',
            color: esFavorita ? '#ffffff' : '#cccccc',
            letterSpacing: '0.01em',
          }}>
            {titulo}
          </div>
          <div style={{
            fontSize: '0.75rem',
            color: esFavorita ? '#D85A30' : '#555',
            marginTop: '2px',
            fontWeight: 400,
          }}>
            {esFavorita ? 'Marcada como favorita' : 'Clic para marcar'}
          </div>
        </div>
      </div>

      {/* Estrella — Parte 3 */}
      <span style={{
        fontSize: '1.3rem',
        opacity: esFavorita ? 1 : 0,
        transform: esFavorita ? 'scale(1)' : 'scale(0.4)',
        transition: 'all 0.2s cubic-bezier(.34,1.56,.64,1)',
        display: 'block',
      }}>
        ⭐
      </span>
    </div>
  )
}

// ─── Parte 1 — App principal con h1 ──────────────────────────────────────────

function App() {

  // ─── Parte 4 — Convertido a Estado Reactivo ───────────────────────────────
  const [peliculas, setPeliculas] = useState([
    'Interstellar',
    'Pulp Fiction',
    'El Señor de los Anillos',
    'Spirited Away',
    'Everything Everywhere All at Once',
  ])

  // ─── Parte 5 — Estado para el Input Controlado ────────────────────────────
  const [nuevaPelicula, setNuevaPelicula] = useState('')

  // Manejador para agregar la película a la lista
  const handleAgregarPelicula = (e) => {
    e.preventDefault() // Evita que la página se recargue al enviar el formulario
    
    // Validación: Evitar agregar textos vacíos o puros espacios
    if (!nuevaPelicula.trim()) return

    // Agrega la película al estado y limpia el input
    setPeliculas([...peliculas, nuevaPelicula.trim()])
    setNuevaPelicula('')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      padding: '0 0 4rem',
      fontFamily: "'Segoe UI', sans-serif",
    }}>

      {/* ── Header / Hero ─────────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(180deg, #1a0a00 0%, #0a0a0a 100%)',
        borderBottom: '1px solid #1f1f1f',
        padding: '3rem 2rem 2.5rem',
        textAlign: 'center',
        marginBottom: '2.5rem',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: '#1a1a1a',
          border: '1px solid #2a2a2a',
          borderRadius: '999px',
          padding: '4px 14px',
          fontSize: '11px',
          color: '#888',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: '1.25rem',
        }}>
          {/* Modificado dinámicamente según la cantidad actual */}
          🎥 Mi colección ({peliculas.length})
        </div>

        {/* Parte 1 — h1 */}
        <h1 style={{
          fontSize: '2.4rem',
          fontWeight: 600,
          color: '#ffffff',
          letterSpacing: '-0.5px',
          margin: '0 0 0.5rem',
          lineHeight: 1.2,
        }}>
          Mis Películas <span style={{ color: '#D85A30' }}>Favoritas</span>
        </h1>

        <p style={{
          color: '#555',
          fontSize: '0.9rem',
          margin: '0 0 2rem',
        }}>
          Haz clic en una película para marcarla como favorita
        </p>

        {/* Stats */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2.5rem',
        }}>
          {[
            { num: peliculas.length, label: 'En lista' },
            { num: '🎬', label: 'Mi cine' },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 600, color: '#fff' }}>{num}</div>
              <div style={{ fontSize: '11px', color: '#555', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Contenedor Principal de la App ─────────────────────────────────── */}
      <div style={{ maxWidth: '580px', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* ── Parte 5 — Formulario de Entrada Controlada ─────────────────────── */}
        <form 
          onSubmit={handleAgregarPelicula}
          style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '2.5rem',
            background: '#141414',
            padding: '8px',
            borderRadius: '14px',
            border: '1px solid #222',
          }}
        >
          <input
            type="text"
            placeholder="Escribe el título de una nueva película..."
            value={nuevaPelicula}
            onChange={(e) => setNuevaPelicula(e.target.value)}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              padding: '0.6rem 0.8rem',
              color: '#ffffff',
              fontSize: '0.95rem',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            style={{
              background: '#D85A30',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.6rem 1.2rem',
              fontSize: '0.9rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.background = '#e6673d'}
            onMouseLeave={(e) => e.target.style.background = '#D85A30'}
          >
            Añadir
          </button>
        </form>

        {/* Encabezado de sección */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '1rem',
        }}>
          <span style={{
            fontSize: '11px',
            color: '#555',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            fontWeight: 500,
          }}>
            Lista de películas
          </span>
          <div style={{ flex: 1, height: '1px', background: '#1f1f1f' }} />
          <span style={{
            fontSize: '11px',
            color: '#444',
            background: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '999px',
            padding: '2px 10px',
          }}>
            {peliculas.length} títulos
          </span>
        </div>

        {/* Parte 4 — map() sobre el array reactivo dinámico */}
        {peliculas.map((titulo, index) => (
          // Se cambió 'key={titulo}' por el título combinado con el index, 
          // para soportar de forma segura si el usuario escribe títulos idénticos.
          <Pelicula key={`${titulo}-${index}`} titulo={titulo} />
        ))}

      </div>
    </div>
  )
}

export default App