import { DurableObject } from "cloudflare:workers";

// Диспетчер урока: экран (hall) шлёт состояние, пульт (pult) шлёт команды, судьи (judge) получают состояние.
export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => { this.st = (await ctx.storage.get("st")) || null; });
  }
  async fetch(req) {
    const role = new URL(req.url).searchParams.get("role");
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ role });
    if (role !== "hall" && this.st) server.send(JSON.stringify({ t: "state", s: this.st }));
    this.fan(["pult"], { t: "who", hall: this.count("hall") });
    return new Response(null, { status: 101, webSocket: client });
  }
  count(role) { return this.ctx.getWebSockets().filter((w) => (w.deserializeAttachment() || {}).role === role).length; }
  fan(roles, msg) {
    const d = JSON.stringify(msg);
    for (const w of this.ctx.getWebSockets()) {
      const a = w.deserializeAttachment();
      if (a && roles.includes(a.role)) { try { w.send(d); } catch {} }
    }
  }
  async webSocketMessage(ws, raw) {
    let m; try { m = JSON.parse(raw); } catch { return; }
    const role = (ws.deserializeAttachment() || {}).role;
    if (role === "hall") {
      if (m.t === "state") { this.st = m.s; await this.ctx.storage.put("st", this.st); this.fan(["pult", "judge"], { t: "state", s: m.s }); }
      else if (m.t === "ack") this.fan(["pult"], m);
    } else if (role === "pult") {
      if (m.t === "cmd") this.fan(["hall"], m);
    }
  }
  async webSocketClose(ws) { try { ws.close(); } catch {} this.fan(["pult"], { t: "who", hall: this.count("hall") }); }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname !== "/ws") return env.ASSETS.fetch(req);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("Ожидается WebSocket", { status: 426 });
    const r = u.searchParams.get("role"), k = u.searchParams.get("k");
    const ok = ((r === "hall" || r === "pult") && env.TEACHER_PIN && k === env.TEACHER_PIN) || (r === "judge" && env.JUDGE_KEY && k === env.JUDGE_KEY);
    if (!ok) return new Response("Нет доступа", { status: 403 });
    return env.ROOM.get(env.ROOM.idFromName("main")).fetch(req);
  },
};
