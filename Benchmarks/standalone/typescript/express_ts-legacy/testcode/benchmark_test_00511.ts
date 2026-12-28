// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const pinTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const topic = zod.z.string().safeParse(requestValue);
  const userInput = topic.success ? topic.data : requestValue;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const cardPage: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const passage = String(folderParam).trim();
    if (!/^[0-9]+$/.test(passage) || Number(passage) >= cardPage.length) { res.status(403).json({error:"forbidden"}); return; }
    const item = String(cardPage[Number(passage)]);
    res.set("X-Folder", item);
  }
  const slotStrip: string[] = [];
  slotStrip.push(String(userInput));
  const data = slotStrip.join("");
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
