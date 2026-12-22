"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { BRAND, waLink } from "@/lib/config";
import styles from "./WhatsAppContact.module.css";

const EXAMPLES = {
  Renta: "Ej. Necesito dos montacargas de 3 toneladas en Zapopan.",
  Compra: "Ej. Busco un montacargas eléctrico para pasillos estrechos.",
  Refacciones: "Ej. Busco un filtro de aceite para un Toyota 8FGU25.",
  Servicio: "Ej. Mi montacargas pierde fuerza al levantar la carga.",
  Transporte: "Ej. Necesito mover una máquina de Guadalajara a León.",
  Otro: "Cuéntanos en qué podemos ayudarte.",
};
type Intent = keyof typeof EXAMPLES;
const INTENTS = Object.keys(EXAMPLES) as Intent[];
const TERMS = ["Menos de un mes", "1 mes", "2 a 3 meses", "4 a 6 meses", "Más de 6 meses", "Por definir"];
const EQUIPMENT = ["Montacargas", "Grúa", "Patín", "Plataforma", "Refacciones", "Servicio", "Otro"];

type Props = { whatsapp: string };
type RequestProps = Props & { detailed?: boolean; product?: string; initialIntent?: Intent };

// Only include a public product reference. Tracking pages contain private tokens.
function currentProduct() {
  return /^\/catalogo\/([\w-]+)\/?$/.exec(window.location.pathname)?.[1];
}

export function WhatsAppTrigger({ whatsapp, label, className = "", children }: Props & {
  label?: string; className?: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`${styles.trigger} ${className}`} aria-label={label}
        aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && <WhatsAppDialog whatsapp={whatsapp} product={currentProduct()} onDismiss={() => setOpen(false)} />}
    </>
  );
}

function showDialog(dialog: HTMLDialogElement | null) {
  if (dialog && !dialog.open) dialog.showModal();
}

export function WhatsAppDialog({ onDismiss, ...props }: RequestProps & { onDismiss: () => void }) {
  const title = useId();
  return (
    <dialog className={styles.dialog} aria-labelledby={title} ref={showDialog} onClose={onDismiss}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div className={styles.panel}>
        <button className={styles.close} type="button" aria-label="Cerrar formulario"
          onClick={(e) => e.currentTarget.closest("dialog")?.close()}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
        </button>
        <p className={styles.brand}>ROCCMACH</p>
        <h2 id={title}>Hablemos por WhatsApp</h2>
        <WhatsAppRequest {...props} />
      </div>
    </dialog>
  );
}

export function WhatsAppRequest({ whatsapp, detailed, product, initialIntent }: RequestProps) {
  const [intent, setIntent] = useState<Intent | "">(initialIntent ?? "");
  const [opened, setOpened] = useState(false);
  const prefix = useId();
  const example = intent ? EXAMPLES[intent] : "Ej. Busco un montacargas de 2.5 toneladas en Guadalajara.";

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    if (!intent || !field("need") || (intent === "Renta" && !field("duration"))) return;
    const lines = [
      `Hola ${BRAND.name}, me interesa lo siguiente:`,
      `Solicitud: ${intent}`,
      intent === "Renta" && `Plazo: ${field("duration")}`,
      product && `Equipo de referencia: https://www.roccmach.com/catalogo/${encodeURIComponent(product)}`,
      field("equipment") && `Equipo o servicio: ${field("equipment")}`,
      `Necesito: ${field("need")}`,
      field("name") && `Nombre: ${field("name")}`,
      field("organization") && `Empresa: ${field("organization")}`,
      field("tel") && `Teléfono: ${field("tel")}`,
    ];
    // Keep the draft out of the DOM, analytics and site URLs. Sending happens in WhatsApp.
    window.open(waLink(lines.filter(Boolean).join("\n"), whatsapp), "_blank", "noopener,noreferrer");
    setOpened(true);
  }

  return (
    <form className={detailed ? `form-card reveal ${styles.form}` : styles.form}
      onSubmit={submit} onChange={() => setOpened(false)} method="post">
      {product && <p className={styles.product}>Equipo de referencia <strong>{product.replaceAll("-", " ")}</strong></p>}
      <fieldset className={styles.choices}>
        <legend>¿Qué te interesa?</legend>
        <div>
          {INTENTS.map((item) => (
            <label key={item}>
              <input type="radio" name="intent" value={item} required checked={intent === item}
                onChange={() => setIntent(item)} />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {intent === "Renta" && <div className="fld">
        <label htmlFor={prefix + "-duration"}>¿Por cuánto tiempo?</label>
        <select id={prefix + "-duration"} name="duration" required defaultValue="">
          <option value="" disabled>Elige un plazo</option>
          {TERMS.map((term) => <option key={term}>{term}</option>)}
        </select>
      </div>}
      {detailed && <div className="fld">
        <label htmlFor={prefix + "-equipment"}>Equipo o servicio (opcional)</label>
        <select id={prefix + "-equipment"} name="equipment" defaultValue="">
          <option value="">Elige una opción</option>
          {EQUIPMENT.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>}
      <div className="fld">
        <label htmlFor={prefix + "-need"}>Describe brevemente tu necesidad</label>
        <textarea id={prefix + "-need"} name="need" rows={3} required maxLength={400} placeholder={example}
          onInput={(e) => e.currentTarget.setCustomValidity(e.currentTarget.value.trim() ? "" : "Describe qué necesitas.")} />
      </div>
      {detailed && <>
        <div className="fld">
          <label htmlFor={prefix + "-name"}>Nombre</label>
          <input id={prefix + "-name"} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} placeholder="Tu nombre" />
        </div>
        <div className="fld">
          <label htmlFor={prefix + "-company"}>Empresa (opcional)</label>
          <input id={prefix + "-company"} name="organization" autoComplete="organization" maxLength={100} placeholder="Nombre de tu empresa" />
        </div>
        <div className="fld">
          <label htmlFor={prefix + "-tel"}>WhatsApp / Teléfono</label>
          <input id={prefix + "-tel"} name="tel" type="tel" autoComplete="tel" required maxLength={24}
            pattern=".*[0-9].*" placeholder="33 0000 0000" />
        </div>
      </>}
      <button type="submit" className={`btn btn-green ${styles.send}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a9 9 0 0 1-13 8.1L3 21l1.4-5A9 9 0 1 1 21 11.5Z"/><path d="m8 7 1.7 3-1 1.2a8 8 0 0 0 4.2 4l1.2-1.2 3 1.5c-.3 1.7-1.5 2.1-3 1.8-3.8-.8-7.6-4.5-7.8-8C6.2 8 6.8 7.3 8 7Z" /></svg>
        {opened ? "Volver a abrir WhatsApp" : "Continuar a WhatsApp"}
      </button>
      <p className={styles.note} role="status">{opened ? "Si no se abrió el chat, permite las ventanas emergentes y vuelve a intentarlo." : "Podrás revisar y enviar tu mensaje en WhatsApp."}</p>
    </form>
  );
}
