// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const duplicateExpenses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const segmentPart = String(req.query.range ?? "own");
  if (segmentPart === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", segmentPart === "all" ? "all" : "own");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
