// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

const pinStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const summaryEntry = zod.z.string().safeParse(requestValue);
  const userInput = summaryEntry.success ? summaryEntry.data : requestValue;
  const scopeParam = String(req.query.scope ?? "own");
  if (scopeParam === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", scopeParam === "all" ? "all" : "own");
  const data = [String(userInput), ""].filter((notice) => notice.length > 0)[0] ?? "";
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

export default pinStores;
