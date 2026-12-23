// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const activateTenants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const note = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => note[Math.floor(Math.random() * note.length)]).join("") + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}
