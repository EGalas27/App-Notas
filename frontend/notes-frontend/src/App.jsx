import { useEffect, useMemo, useState } from 'react'

const API = '/api'

async function fetchText(url, options) {
  const res = await fetch(url, options)
  const text = await res.text()
  if (!res.ok) throw new Error(`${res.status} ${text}`)
  return text
}

async function fetchJson(url, options) {
  const text = await fetchText(url, options)
  return text ? JSON.parse(text) : null
}

export default function App() {
  const [notas, setNotas] = useState([])
  const [categorias, setCategorias] = useState([])

  // filtros
  const [verArchivadas, setVerArchivadas] = useState(false)
  const [filtroCategoriaId, setFiltroCategoriaId] = useState('') // '' = sin filtro

  // crear
  const [descripcion, setDescripcion] = useState('')
  const [categoriaIdsCrear, setCategoriaIdsCrear] = useState([]) // many-to-many

  // editar (modo edición por nota)
  const [editId, setEditId] = useState(null)
  const [editDescripcion, setEditDescripcion] = useState('')
  const [editCategoriaIds, setEditCategoriaIds] = useState([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const queryNotas = useMemo(() => {
    const params = new URLSearchParams()
    params.set('archivada', String(verArchivadas))
    if (filtroCategoriaId) params.set('categoriaId', filtroCategoriaId)
    return `${API}/notas?${params.toString()}`
  }, [verArchivadas, filtroCategoriaId])

  async function cargarTodo() {
    try {
      setError('')
      setLoading(true)
      const [cats, ns] = await Promise.all([
        fetchJson(`${API}/categorias`),
        fetchJson(queryNotas),
      ])
      setCategorias(Array.isArray(cats) ? cats : [])
      setNotas(Array.isArray(ns) ? ns : [])
    } catch (e) {
      setError(String(e.message || e))
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarTodo()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryNotas])

  function toggleInArray(arr, id) {
    return arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]
  }

  async function crearNota(e) {
    e.preventDefault()
    const desc = descripcion.trim()
    if (!desc) return

    try {
      setError('')
      setLoading(true)
      await fetchJson(`${API}/notas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          descripcion: desc,
          categoriaIds: categoriaIdsCrear, // <-- many-to-many
          archivada: false,
        }),
      })
      setDescripcion('')
      setCategoriaIdsCrear([])
      await cargarTodo()
    } catch (e) {
      setError(`Crear: ${e.message}`)
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  function iniciarEdicion(n) {
    setEditId(n.id)
    setEditDescripcion(n.descripcion || '')
    // backend debería devolver categorias: [{id,nombre}, ...]
    setEditCategoriaIds((n.categorias || []).map((c) => c.id))
  }

  function cancelarEdicion() {
    setEditId(null)
    setEditDescripcion('')
    setEditCategoriaIds([])
  }

  async function guardarEdicion(id) {
    const desc = editDescripcion.trim()
    if (!desc) return

    try {
      setError('')
      setLoading(true)
      await fetchJson(`${API}/notas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          descripcion: desc,
          categoriaIds: editCategoriaIds,
        }),
      })
      cancelarEdicion()
      await cargarTodo()
    } catch (e) {
      setError(`Editar: ${e.message}`)
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  async function eliminarNota(id) {
    if (!confirm('¿Eliminar nota?')) return
    try {
      setError('')
      setLoading(true)
      await fetchText(`${API}/notas/${id}`, { method: 'DELETE' })
      await cargarTodo()
    } catch (e) {
      setError(`Eliminar: ${e.message}`)
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  async function archivar(id) {
    try {
      setError('')
      setLoading(true)
      await fetchJson(`${API}/notas/${id}/archivar`, { method: 'PATCH' })
      await cargarTodo()
    } catch (e) {
      setError(`Archivar: ${e.message}`)
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  async function desarchivar(id) {
    try {
      setError('')
      setLoading(true)
      await fetchJson(`${API}/notas/${id}/desarchivar`, { method: 'PATCH' })
      await cargarTodo()
    } catch (e) {
      setError(`Desarchivar: ${e.message}`)
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 16, maxWidth: 900 }}>
      <h2>Notas</h2>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
        <button
          onClick={() => setVerArchivadas(false)}
          disabled={loading || !verArchivadas}
        >
          Activas
        </button>

        <button
          onClick={() => setVerArchivadas(true)}
          disabled={loading || verArchivadas}
        >
          Archivadas
        </button>

        <div style={{ marginLeft: 'auto' }}>
          <select
            value={filtroCategoriaId}
            onChange={(e) => setFiltroCategoriaId(e.target.value)}
            disabled={loading}
          >
            <option value="">(Sin filtro)</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                Filtrar: {c.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      <form onSubmit={crearNota} style={{ padding: 12, border: '1px solid #333', marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Nueva nota..."
            style={{ flex: 1 }}
            disabled={loading}
          />
          <button type="submit" disabled={loading || !descripcion.trim()}>
            Crear
          </button>
        </div>

        <div style={{ marginTop: 8 }}>
          <div style={{ marginBottom: 4 }}>Categorías:</div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {categorias.map((c) => (
              <label key={c.id} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <input
                  type="checkbox"
                  checked={categoriaIdsCrear.includes(c.id)}
                  onChange={() => setCategoriaIdsCrear(toggleInArray(categoriaIdsCrear, c.id))}
                  disabled={loading}
                />
                {c.nombre}
              </label>
            ))}
          </div>
        </div>
      </form>

      {error && <div style={{ color: '#ff6b6b', marginBottom: 12 }}>{error}</div>}
      {loading && <div style={{ marginBottom: 12 }}>Cargando...</div>}

      <ul style={{ display: 'grid', gap: 10, paddingLeft: 18 }}>
        {notas.map((n) => (
          <li key={n.id}>
            {editId === n.id ? (
              <div style={{ display: 'grid', gap: 8 }}>
                <input
                  value={editDescripcion}
                  onChange={(e) => setEditDescripcion(e.target.value)}
                  disabled={loading}
                />

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {categorias.map((c) => (
                    <label key={c.id} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <input
                        type="checkbox"
                        checked={editCategoriaIds.includes(c.id)}
                        onChange={() => setEditCategoriaIds(toggleInArray(editCategoriaIds, c.id))}
                        disabled={loading}
                      />
                      {c.nombre}
                    </label>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => guardarEdicion(n.id)} disabled={loading || !editDescripcion.trim()}>
                    Guardar
                  </button>
                  <button onClick={cancelarEdicion} disabled={loading}>
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <span>
                  #{n.id} - {n.descripcion}{' '}
                  <span style={{ opacity: 0.8 }}>
                    (
                    {(n.categorias || []).map((c) => c.nombre).join(', ') || 'Sin categorías'}
                    )
                  </span>
                  {' '} - {n.archivada ? 'Archivada' : 'Activa'}
                </span>

                <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                  <button onClick={() => iniciarEdicion(n)} disabled={loading}>
                    Editar
                  </button>
                  <button onClick={() => eliminarNota(n.id)} disabled={loading}>
                    Eliminar
                  </button>

                  {n.archivada ? (
                    <button onClick={() => desarchivar(n.id)} disabled={loading}>
                      Desarchivar
                    </button>
                  ) : (
                    <button onClick={() => archivar(n.id)} disabled={loading}>
                      Archivar
                    </button>
                  )}
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
