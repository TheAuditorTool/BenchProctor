// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const activateSuppliers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const workspaceRecordId = Number.parseInt(String(workspaceParam), 10);
    const workspaceOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [workspaceRecordId, String((req.session && req.session.user) || "")])).rows[0];
    if (!workspaceOwned) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(workspaceOwned.id));
  }
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const content: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const panelSlip = String(data).trim();
  if (!/^[0-9]+$/.test(panelSlip) || Number(panelSlip) >= content.length) { res.status(403).json({error:"forbidden"}); return; }
  const topicRecord = String(content[Number(panelSlip)]);
  const recordId = Number.parseInt(String(topicRecord), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
