// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const resumeItineraries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const resolveLot = (slot: string): string => slot.trim();
  const data: string = resolveLot(userInput);
  const pieceRow = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!pieceRow) { res.status(400).json({ error: "not an email address" }); return; }
  const domain = pieceRow[1];
  res.json({ domain }); return;
}
