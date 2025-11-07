"use client";

import { useEffect, useState } from "react";

type J = any;

function Card(props: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
      <h2 className="text-lg font-semibold mb-3">{props.title}</h2>
      {props.children}
    </section>
  );
}

function Btn(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;
  return (
    <button
      {...rest}
      className={
        "px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-60 " +
        className
      }
    />
  );
}

export default function Home() {
  const [health, setHealth] = useState<J>(null);
  const [endpoint, setEndpoint] = useState<J>(null);
  const [collections, setCollections] = useState<J>(null);
  const [settlements, setSettlements] = useState<J>(null);
  const [events, setEvents] = useState<J[]>([]);
  const [loading, setLoading] = useState<string | null>(null);

  const [from, setFrom] = useState<string>("2025-11-01");
  const [to, setTo] = useState<string>("2025-11-07");

  async function call(path: string, init?: RequestInit) {
    setLoading(path);
    try {
      const r = await fetch(path, init);
      const text = await r.text();
      try { return JSON.parse(text); } catch { return text; }
    } finally {
      setLoading(null);
    }
  }

  // Poll del feed (si existe /api/webhooks/last)
  useEffect(() => {
    let id: any;
    const tick = async () => {
      try {
        const r = await fetch(`/api/webhooks/last?limit=50`);
        if (r.ok) {
          const data = await r.json();
          setEvents(data.events || []);
        }
      } catch {}
      id = setTimeout(tick, 4000);
    };
    tick();
    return () => clearTimeout(id);
  }, []);

  return (
    <main className="mx-auto max-w-6xl p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Cucuru – Bridge Monitor</h1>
          <p className="text-slate-600">Health, Webhook y Consultas (via Railway bridge)</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="1) Health del Bridge">
          <div className="flex items-center gap-3">
            <Btn disabled={loading!==null} onClick={async ()=> setHealth(await call("/api/health"))}>
              Consultar /api/health
            </Btn>
            {health?.ok && (
              <span className="text-sm px-2 py-1 rounded bg-emerald-100 text-emerald-800">
                OK · inbound: {String(health?.inbound_header_enabled)} · hmac: {String(health?.hmac_enabled)}
              </span>
            )}
          </div>
          <pre className="mt-3 bg-slate-50 rounded-lg p-3 text-xs overflow-auto">
            {health ? JSON.stringify(health, null, 2) : "—"}
          </pre>
        </Card>

        <Card title="2) Webhook">
          <div className="flex flex-wrap items-center gap-3">
            <Btn disabled={loading!==null}
                 onClick={async ()=> {
                   const r = await call("/api/webhooks/register", { method:"POST" });
                   alert("Register: " + (typeof r === "string" ? r : JSON.stringify(r)));
                 }}>
              Registrar (dispara POST de prueba)
            </Btn>
            <Btn disabled={loading!==null}
                 className="bg-indigo-600 hover:bg-indigo-500"
                 onClick={async ()=> setEndpoint(await call("/api/webhooks/endpoint"))}>
              Ver endpoint
            </Btn>
            <Btn disabled={loading!==null}
                 className="bg-rose-600 hover:bg-rose-500"
                 onClick={async ()=> {
                   const r = await call("/api/webhooks/endpoint", { method: "DELETE" });
                   alert("Delete: " + (typeof r === "string" ? r : JSON.stringify(r)));
                   setEndpoint(null);
                 }}>
              Eliminar endpoint
            </Btn>
          </div>
          <pre className="mt-3 bg-slate-50 rounded-lg p-3 text-xs overflow-auto">
            {endpoint ? JSON.stringify(endpoint, null, 2) : "—"}
          </pre>
        </Card>

        <Card title="3) Consultas (collections / settlements)">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-sm">from:
              <input className="ml-2 rounded border px-2 py-1" value={from} onChange={e=>setFrom(e.target.value)} />
            </label>
            <label className="text-sm">to:
              <input className="ml-2 rounded border px-2 py-1" value={to} onChange={e=>setTo(e.target.value)} />
            </label>
            <Btn disabled={loading!==null}
                 className="bg-slate-900"
                 onClick={async ()=> setCollections(await call(`/api/collections?date_from=${from}&date_to=${to}`))}>
              Collections
            </Btn>
            <Btn disabled={loading!==null}
                 className="bg-slate-900"
                 onClick={async ()=> setSettlements(await call(`/api/settlements?date_from=${from}&date_to=${to}`))}>
              Settlements
            </Btn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
            <div>
              <div className="text-sm font-medium mb-1 text-slate-700">Collections</div>
              <pre className="bg-slate-50 rounded-lg p-3 text-xs overflow-auto">
                {collections ? JSON.stringify(collections, null, 2) : "—"}
              </pre>
            </div>
            <div>
              <div className="text-sm font-medium mb-1 text-slate-700">Settlements</div>
              <pre className="bg-slate-50 rounded-lg p-3 text-xs overflow-auto">
                {settlements ? JSON.stringify(settlements, null, 2) : "—"}
              </pre>
            </div>
          </div>
        </Card>

        <Card title="4) Feed de Webhooks (últimos 50)">
          <div className="text-sm text-slate-600">Se actualiza cada ~4s (si el bridge expone <code>/api/webhooks/last</code>).</div>
          <div className="mt-3 space-y-2 max-h-[420px] overflow-auto">
            {events.length === 0 ? (
              <div className="text-sm text-slate-500">— Sin eventos —</div>
            ) : events.map((e, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs text-slate-500 mb-1">
                  {e.type} · attempt={e.attempt} · ts={e.ts}
                </div>
                <pre className="text-xs overflow-auto">{JSON.stringify(e.body || e.payload, null, 2)}</pre>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  );
}
