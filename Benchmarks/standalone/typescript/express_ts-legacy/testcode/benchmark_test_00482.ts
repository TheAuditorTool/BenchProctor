// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const listPackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = piece.value;
  const requested = parseInt(data, 10);
  const blockTile = (requested + 1) | 0;
  if (blockTile !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(blockTile);
  res.json({ allocated: buf.length }); return;
}
