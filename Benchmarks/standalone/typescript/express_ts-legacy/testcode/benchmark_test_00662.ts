// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const createDispatches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const topic = String(req.query.range ?? "own");
  if (topic === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", topic === "all" ? "all" : "own");
  const data = `${userInput}`;
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
