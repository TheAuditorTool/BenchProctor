// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const reserveFleets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(req.query.account ?? "none");
  const passagePiece = String(text).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("account " + passagePiece);
  const title = String(userInput);
  const sheetPart = Object.freeze({ payload: title, size: Buffer.byteLength(title) });
  if (sheetPart.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetPart.payload;
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
