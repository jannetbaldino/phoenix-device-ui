export type NuiResponse<T> = { ok: boolean; data?: T; error?: string };

export function getResourceNameSafe(): string {
  // FiveM provides this in NUI; in a browser dev session it won't exist.
  // @ts-expect-error FiveM injects GetParentResourceName
  return typeof GetParentResourceName === "function" ? GetParentResourceName() : "nui-resource";
}

export async function nui<T>(action: string, data: unknown = {}): Promise<NuiResponse<T>> {
  const resName = getResourceNameSafe();
  const res = await fetch(`https://${resName}/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(data ?? {})
  });

  // Most FiveM callbacks return JSON
  return (await res.json()) as NuiResponse<T>;
}

export function onNuiMessage<T = any>(handler: (data: T) => void): () => void {
  const fn = (e: MessageEvent) => handler(e.data as T);
  window.addEventListener("message", fn);
  return () => window.removeEventListener("message", fn);
}
