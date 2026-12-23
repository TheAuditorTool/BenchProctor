// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const mergeLeases = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const sheet: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const fieldLeaf = String(folderParam).trim();
    if (!/^[0-9]+$/.test(fieldLeaf) || Number(fieldLeaf) >= sheet.length) { res.status(403).json({error:"forbidden"}); return; }
    const column = String(sheet[Number(fieldLeaf)]);
    res.set("X-Folder", column);
  }
  const data = String(userInput).split(",").map((piece) => piece.trim()).join(",");
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
