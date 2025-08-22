import React, { useEffect, useState } from "react";
import { PersonaService } from "../api/service/PersonaService";
import { TipoService } from "../api/service/TipoService";
import { UsuarioService } from "../api/service/UsuarioService";
import ModalConfirmacion from "./ModalConfirmacion";


export default function Table({ type }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [modal, setModal] = useState({ open: false, mode: null, row: null });
    const [form, setForm] = useState({});
    const [tipos, setTipos] = useState([]);

    // Obtener funciones del service según el tipo
    const getService = () => {
        if (type === "personas") return PersonaService;
        if (type === "tipos") return TipoService;
        if (type === "usuarios") return UsuarioService;
        return null;
    };

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        const service = getService();
        let fetchFn = null;
        if (type === "personas") fetchFn = service.listarPersonas;
        else if (type === "tipos") fetchFn = service.listar;
        else if (type === "usuarios") fetchFn = service.listar;
        try {
            let tiposArr = [];
            if (type === "usuarios") {
                // Obtener tipos para hacer join
                const tiposRes = await TipoService.listar();
                if (Array.isArray(tiposRes)) tiposArr = tiposRes;
                else if (tiposRes && Array.isArray(tiposRes.data)) tiposArr = tiposRes.data;
                else if (tiposRes && Array.isArray(tiposRes.tipos)) tiposArr = tiposRes.tipos;
                setTipos(tiposArr);
            }
            if (fetchFn) {
                const res = await fetchFn();
                console.log('Respuesta API usuarios/listar:', res);
                let arr = [];
                if (type === "usuarios") {
                    // Si la respuesta es un array plano de usuarios, úsalo directamente
                    if (Array.isArray(res) && res.length && res[0].usuario) {
                        arr = res;
                    } else if (res && Array.isArray(res.usuarios)) {
                        arr = res.usuarios;
                    } else if (Array.isArray(res)) {
                        // Si la respuesta es agrupada por tipo, aplanar
                        res.forEach(tipo => {
                            if (Array.isArray(tipo.usuarios)) {
                                tipo.usuarios.forEach(usuario => {
                                    arr.push({
                                        ...usuario,
                                        id_tipo: usuario.id_tipo || tipo.id_tipo || tipo.id,
                                    });
                                });
                            }
                        });
                    }
                    // Eliminar duplicados por id (por si acaso)
                    const seen = new Set();
                    arr = arr.filter(u => {
                        if (seen.has(u.id)) return false;
                        seen.add(u.id);
                        return true;
                    });
                    setData(arr);
                } else if (Array.isArray(res)) setData(res);
                else if (res && Array.isArray(res.data)) setData(res.data);
                else if (res && Array.isArray(res.personas)) setData(res.personas);
                else if (res && Array.isArray(res.tipos)) setData(res.tipos);
                else setData([]);
            } else {
                setError("Tipo de tabla no válido");
            }
        } catch (err) {
            setError("Error al cargar datos");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line
    }, [type]);

    // Eliminar
    const handleDelete = async () => {
        const service = getService();
        let idField = Object.keys(modal.row).find(k => k.startsWith('id'));
        if (service && idField) {
            let eliminarFn = null;
            if (type === "personas") eliminarFn = service.eliminarPersona;
            else if (type === "tipos") eliminarFn = service.eliminarTipo;
            else if (type === "usuarios") eliminarFn = service.eliminarUsuario;
            if (eliminarFn) {
                await eliminarFn(modal.row[idField]);
                setModal({ open: false, mode: null, row: null });
                fetchData();
            }
        }
    };

    // Actualizar
    const handleUpdate = async () => {
        const service = getService();
        let idField = Object.keys(form).find(k => k.startsWith('id'));
        if (service && idField) {
            let actualizarFn = null;
            if (type === "personas") actualizarFn = service.actualizarPersonas;
            else if (type === "tipos") actualizarFn = service.actualizarTipo;
            else if (type === "usuarios") actualizarFn = service.actualizarUsuario;
            if (actualizarFn) {
                await actualizarFn(form[idField], form);
                setModal({ open: false, mode: null, row: null });
                fetchData();
            }
        }
    };

    // Abrir modal actualizar
    const openUpdateModal = (row) => {
        setForm(row);
        setModal({ open: true, mode: 'update', row });
    };

    // Abrir modal eliminar
    const openDeleteModal = (row) => {
        setModal({ open: true, mode: 'delete', row });
    };

    if (loading) return <div>Cargando...</div>;
    if (error) return <div>{error}</div>;
    if (!data || data.length === 0) return <div>No hay datos</div>;


    // Determinar columnas según el tipo
    let columns = Object.keys(data[0] || {});
    if (type === "usuarios") {
        // Mostrar nombre del tipo/rol en vez de id_tipo
        columns = columns.filter(c => c !== "id_tipo");
        columns.push("rol");
    }
    // Agregar columnas de acción
    columns = [...columns, 'Actualizar', 'Eliminar'];

    return (
        <div style={{ overflowX: "auto" }}>
            <table border="1" cellPadding="8" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col}>{col}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, idx) => (
                        <tr key={idx}>
                            {columns.map((col) => {
                                if (col === 'Actualizar') {
                                    return <td key={col}><button onClick={() => openUpdateModal(row)}>Actualizar</button></td>;
                                }
                                if (col === 'Eliminar') {
                                    return <td key={col}><button onClick={() => openDeleteModal(row)}>Eliminar</button></td>;
                                }
                                if (col === 'rol' && type === 'usuarios') {
                                    // Buscar el nombre del tipo/rol (soporta id_tipo o id en tipos)
                                    const tipo = tipos.find(t => (t.id_tipo === row.id_tipo) || (t.id === row.id_tipo));
                                    return <td key={col}>{tipo ? tipo.cargo || tipo.nombre || tipo.tipo : row.id_tipo}</td>;
                                }
                                const value = row[col];
                                if (value === null || value === undefined) return <td key={col}></td>;
                                if (Array.isArray(value)) {
                                    if (value.length > 0 && typeof value[0] === 'object') {
                                        return <td key={col}>{value.map((v, i) => {
                                            if (typeof v === 'object') {
                                                if ('nombre' in v) return v.nombre + (i < value.length-1 ? ', ' : '');
                                                if ('usuario' in v) return v.usuario + (i < value.length-1 ? ', ' : '');
                                                if ('id' in v) return v.id + (i < value.length-1 ? ', ' : '');
                                                return JSON.stringify(v) + (i < value.length-1 ? ', ' : '');
                                            }
                                            return v + (i < value.length-1 ? ', ' : '');
                                        })}</td>;
                                    }
                                    return <td key={col}>{value.join(', ')}</td>;
                                }
                                if (typeof value === 'object') {
                                    if ('nombre' in value) return <td key={col}>{value.nombre}</td>;
                                    if ('usuario' in value) return <td key={col}>{value.usuario}</td>;
                                    if ('id' in value) return <td key={col}>{value.id}</td>;
                                    return <td key={col}>{JSON.stringify(value)}</td>;
                                }
                                return <td key={col}>{value}</td>;
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>

            <ModalConfirmacion
                open={modal.open && modal.mode === 'delete'}
                title="¿Seguro que desea eliminar este registro?"
                onClose={() => setModal({ open: false, mode: null, row: null })}
                onConfirm={handleDelete}
            >
                <div>Esta acción no se puede deshacer.</div>
            </ModalConfirmacion>

            <ModalConfirmacion
                open={modal.open && modal.mode === 'update'}
                title="Actualizar registro"
                onClose={() => setModal({ open: false, mode: null, row: null })}
                onConfirm={handleUpdate}
            >
                <form onSubmit={e => { e.preventDefault(); handleUpdate(); }}>
                    {Object.keys(form).map((key) => (
                        <div key={key} style={{ marginBottom: 8 }}>
                            <label style={{ marginRight: 8 }}>{key}:</label>
                            <input
                                type="text"
                                value={form[key] ?? ''}
                                onChange={e => setForm({ ...form, [key]: e.target.value })}
                                disabled={key.startsWith('id')}
                            />
                        </div>
                    ))}
                </form>
            </ModalConfirmacion>
        </div>
    );
}
