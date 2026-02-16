import React, { useEffect, useMemo, useState } from "react";
import { nui, onMessage } from "../../packages/ui-shared/src/nui";
import type { Bootstrap, UiInbound } from "../../packages/ui-shared/src/types";
import { appsFor, type AppId } from "../../packages/ui-shared/src/deviceApps";

export default function App({ device }: { device: "phone" | "tablet" }) {
  const [open, setOpen] = useState(false);
  const [bootstrap, setBootstrap] = useState<Bootstrap | null>(null);
  const [active, setActive] = useState<AppId>("home");

  const appList = useMemo(() => appsFor(device), [device]);

  useEffect(() => {
    return onMessage<UiInbound>((msg) => {
      if (msg.action === "open") {
        setBootstrap(msg.data);
        setOpen(true);
        setActive("home");
      } else if (msg.action === "close") {
        setOpen(false);
      }
    });
  }, []);

  if (!open) return null;

  async function close() {
    // Works for BOTH after you add the tablet parity callback for "close"
    await nui("close", {});
  }

  return (
    <div style={{ width: "100vw", height: "100vh", background: "rgba(0,0,0,0.35)", display: "flex" }}>
      <div style={{ width: 260, padding: 12, borderRight: "1px solid rgba(255,255,255,0.12)" }}>
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700 }}>{device.toUpperCase()}</div>
          <div style={{ opacity: 0.8, fontSize: 12 }}>
            {bootstrap?.user?.phone_number} · {bootstrap?.user?.citizenid}
          </div>
        </div>

        {appList.map((id) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            style={{
              width: "100%",
              marginBottom: 6,
              padding: 10,
              textAlign: "left",
              background: active === id ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)",
              color: "white",
              border: "none",
              borderRadius: 10,
              cursor: "pointer",
            }}
          >
            {id}
          </button>
        ))}

        <button
          onClick={close}
          style={{
            width: "100%",
            marginTop: 12,
            padding: 10,
            background: "rgba(255,80,80,0.18)",
            color: "white",
            border: "none",
            borderRadius: 10,
            cursor: "pointer",
          }}
        >
          Close
        </button>
      </div>

      <div style={{ flex: 1, padding: 16, color: "white" }}>
        <h2 style={{ marginTop: 0 }}>{active}</h2>

        {active === "messages" && <MessagesDemo />}
        {active === "calls" && <CallsDemo />}
        {active === "wallet" && <WalletDemo />}
        {active === "business" && <BusinessDemo />}
        {active === "home" && <div>Home</div>}
      </div>
    </div>
  );
}

function MessagesDemo() {
  const [peer, setPeer] = useState("");
  const [body, setBody] = useState("");
  const [resp, setResp] = useState<any>(null);

  async function send() {
    const r = await nui("sendMessage", { peer_number: peer, body });
    setResp(r);
  }

  return (
    <div>
      <input value={peer} onChange={(e) => setPeer(e.target.value)} placeholder="peer_number" />
      <input value={body} onChange={(e) => setBody(e.target.value)} placeholder="message" />
      <button onClick={send}>Send</button>
      <pre>{JSON.stringify(resp, null, 2)}</pre>
    </div>
  );
}

function CallsDemo() {
  const [number, setNumber] = useState("");
  const [resp, setResp] = useState<any>(null);

  async function dial() {
    const r = await nui("callDial", { number });
    setResp(r);
  }

  return (
    <div>
      <input value={number} onChange={(e) => setNumber(e.target.value)} placeholder="number" />
      <button onClick={dial}>Dial</button>
      <pre>{JSON.stringify(resp, null, 2)}</pre>
    </div>
  );
}

function WalletDemo() {
  const [resp, setResp] = useState<any>(null);

  async function load() {
    const r = await nui("walletGetAccounts", {});
    setResp(r);
  }

  return (
    <div>
      <button onClick={load}>Load accounts</button>
      <pre>{JSON.stringify(resp, null, 2)}</pre>
    </div>
  );
}

function BusinessDemo() {
  const [resp, setResp] = useState<any>(null);

  async function load() {
    const r = await nui("biz_listBusinesses", {});
    setResp(r);
  }

  return (
    <div>
      <button onClick={load}>List businesses</button>
      <pre>{JSON.stringify(resp, null, 2)}</pre>
    </div>
  );
}
