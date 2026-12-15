// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

const transferPatients = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferPatients"])).rows[0]?.value ?? "");
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, entropyBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("hex");
  res.json({ token, label: String(data) });
}

export const storeTransferPatients = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferPatients", draft]);
  res.json({ saved: true });
};

export default transferPatients;
