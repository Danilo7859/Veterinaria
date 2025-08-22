import React from "react";

export default function ModalConfirmacion({ open, title, children, onClose, onConfirm }) {
    if (!open) return null;
    return (
        <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000
        }}>
        <div style={{ background: "#fff", padding: 24, borderRadius: 8, minWidth: 320 }}>
            <h3>{title}</h3>
            <div>{children}</div>
            <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button onClick={onClose}>Cancelar</button>
            <button onClick={onConfirm} style={{ background: "#e53e3e", color: "#fff" }}>Confirmar</button>
            </div>
        </div>
        </div>
    );
}
