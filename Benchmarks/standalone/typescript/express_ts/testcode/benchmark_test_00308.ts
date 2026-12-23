// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const estimateLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(req.query.scale ?? "1.5");
  const pieceItem = parseFloat(String(panel));
  res.set("X-Scale", String(pieceItem));
  const data = String(userInput).split(",").map((listing) => listing.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ accepted: true });
}
