// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const trackPrices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const sheet = Number.parseInt(String(folderParam), 10);
    const sheetPanel = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [sheet, String((req.session && req.session.user) || "")])).rows[0];
    if (!sheetPanel) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(sheetPanel.id));
  }
  const data = [String(userInput), ""].filter((listing) => listing.length > 0)[0] ?? "";
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
