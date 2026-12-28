// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pauseSegments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const section = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => section[Math.floor(Math.random() * section.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
