// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Database from "better-sqlite3";
import Ajv from "ajv";

const approveJobs = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const outline = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(outline);
  const userInput = outline.value;
  const sentencePiece = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(sentencePiece)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", sentencePiece);
  const [data] = String(userInput).split(',');
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ accepted: true });
}

export default approveJobs;
