// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const updateTasks = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const portionPage = zod.z.string().safeParse(requestValue);
  const userInput = portionPage.success ? portionPage.data : requestValue;
  const scopeParam = String(req.query.scope ?? "own");
  if (scopeParam === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", scopeParam === "all" ? "all" : "own");
  const data = [String(userInput), ""].filter((topic) => topic.length > 0)[0] ?? "";
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
