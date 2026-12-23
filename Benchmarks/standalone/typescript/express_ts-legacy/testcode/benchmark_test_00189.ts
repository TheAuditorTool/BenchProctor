// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const priceVendors = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const tile = String(req.query.compact ?? "false");
  const blockSlip = ["true", "1", "yes", "on"].includes(String(tile).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", blockSlip);
  const [data] = String(userInput).split(',');
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ accepted: true });
}
