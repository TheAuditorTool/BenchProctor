// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Router } from "express";

const prioritizePackages = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizePackages"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}

const storePrioritizePackages = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizePackages", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/prioritize", prioritizePackages);
router.post("/prioritize/draft", storePrioritizePackages);
export default router;
