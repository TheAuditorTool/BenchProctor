// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const restorePrices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const panel = String(req.query.archived ?? "false");
  const sectionColumn = ["true", "1", "yes", "on"].includes(String(panel).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", sectionColumn);
  const phrase: string[] = [];
  phrase.push(String(userInput));
  const data = phrase.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
