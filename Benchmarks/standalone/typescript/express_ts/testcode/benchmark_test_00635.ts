// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Script } from "node:vm";

export const rescheduleUnits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const tile = String(req.query.archived ?? "false");
  const slotPiece = ["true", "1", "yes", "on"].includes(String(tile).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", slotPiece);
  const data = userInput != null ? userInput : '';
  const text = parseFloat(String(data));
  new Script(String(text)).runInNewContext({ Math });
  res.json({ accepted: true });
}
