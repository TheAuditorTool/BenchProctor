// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const submitKits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const outline: string[] = [];
  const extendPart = (subjectStrip: string): void => { outline.push(subjectStrip); };
  String(userInput).split("\n").forEach(extendPart);
  const data: string = outline.join("\n");
  const fragment: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const piece = String(data).trim();
  if (!/^[0-9]+$/.test(piece) || Number(piece) >= fragment.length) { res.status(403).json({error:"forbidden"}); return; }
  const rowColumn = String(fragment[Number(piece)]);
  const recordId = Number.parseInt(String(rowColumn), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
