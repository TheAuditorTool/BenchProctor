// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as zod from "zod";

export const notifyDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const column = zod.z.string().safeParse(requestValue);
  const userInput = column.success ? column.data : requestValue;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const itemExtent: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const notice = String(folderParam).trim();
    if (!/^[0-9]+$/.test(notice) || Number(notice) >= itemExtent.length) { res.status(403).json({error:"forbidden"}); return; }
    const passage = String(itemExtent[Number(notice)]);
    res.set("X-Folder", passage);
  }
  const pieceEntry: string[] = [];
  pieceEntry.push(String(userInput));
  const data = pieceEntry.join("");
  const recordId = Number.parseInt(String(data), 10);
  const snapshotPanel = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
  if (!snapshotPanel) { res.status(403).json({ error: "forbidden" }); return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
