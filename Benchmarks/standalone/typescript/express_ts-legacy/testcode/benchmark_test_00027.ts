// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const restoreWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const detail: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const postingGroup = String(folderParam).trim();
    if (!/^[0-9]+$/.test(postingGroup) || Number(postingGroup) >= detail.length) { res.status(403).json({error:"forbidden"}); return; }
    const sheet = String(detail[Number(postingGroup)]);
    res.set("X-Folder", sheet);
  }
  const data = String(userInput).split(",").map((listing) => listing.trim()).join(",");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
