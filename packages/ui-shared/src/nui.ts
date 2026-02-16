export type NuiResp<T> = { ok: boolean; data?: T; error?: string };

declare global {
  // FiveM injects this in NUI
  // eslint-disable-next-line no-var
  var GetParentResourceName: undefined | (() => string);
}

export function getResName(): string {
  try {
    return typeof globalThis.GetParentResourceName === "function"
      ? globalThis.GetParentResourceName()
      : "nui-resource";
  } catch {
    return "nui-resource";
  }
}

export async function nui<T>(action: string, payload: unknown = {}): Promise<NuiResp<T>> {
  const res = await fetch(`https://${getResName()}/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(payload ?? {}),
  });
  return (await res.json()) as NuiResp<T>;
}

export function onMessage<T>(fn: (data: T) => void) {
  const handler = (e: MessageEvent) => fn(e.data as T);
  window.addEventListener("message", handler);
  return () => window.removeEventListener("message", handler);
}
