export type DeviceKind = "phone" | "tablet";

export type AppId = "home" | "messages" | "wallet" | "calls" | "business";

export function appsFor(device: DeviceKind): AppId[] {
  if (device === "tablet") return ["home", "messages", "wallet", "calls", "business"];
  return ["home", "messages", "wallet", "calls"];
}
