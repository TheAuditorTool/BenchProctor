// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rescheduleBookings = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body.variables?.input) as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  req.app.set("announcement", String(processed));
  res.json({ accepted: true });
}
