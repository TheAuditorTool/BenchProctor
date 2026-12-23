// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const finalizeSeasons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const fragmentEntry = String(req.query.zoom ?? "1");
  const text = parseFloat(String(fragmentEntry));
  res.set("X-Zoom", String(text));
  const card = userInput;
  const data = (card && card.length > 0) ? card : 'default';
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
