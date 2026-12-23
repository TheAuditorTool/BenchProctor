// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const holdTerms = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const paragraph = String(req.query.zoom ?? "1");
  const recordSlip = parseFloat(String(paragraph));
  res.set("X-Zoom", String(recordSlip));
  const data = `${userInput}`;
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}
