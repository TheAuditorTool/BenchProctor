// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const submitAssets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const panel = String(req.query.archived ?? "false");
  const tileGroup = ["true", "1", "yes", "on"].includes(String(panel).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", tileGroup);
  const card: string[] = [];
  card.push(String(userInput));
  const data = card.join("");
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
