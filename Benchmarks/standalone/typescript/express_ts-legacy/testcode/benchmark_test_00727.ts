// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const planJobs = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const workspaceRecordId = Number.parseInt(String(workspaceParam), 10);
    const workspaceOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [workspaceRecordId, String((req.session && req.session.user) || "")])).rows[0];
    if (!workspaceOwned) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(workspaceOwned.id));
  }
  const data = userInput != null ? userInput : '';
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}
