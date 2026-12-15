// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import { Router } from "express";

const lockInspections = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockInspections"])).rows[0]?.value ?? "");
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((name: string) => fs.readFileSync(path.join("/etc/app/tls/certs", name)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

const storeLockInspections = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockInspections", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/lock", lockInspections);
router.post("/lock/draft", storeLockInspections);
export default router;
