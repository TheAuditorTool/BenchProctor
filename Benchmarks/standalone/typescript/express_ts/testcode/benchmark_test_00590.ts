// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const updatePromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const stripPiece: string[] = [];
  stripPiece.push(String(userInput));
  const data = stripPiece.join("");
  const recordCount = parseInt(String(data), 10);
  const cardLeaf = (recordCount * 64) >>> 0;
  if (cardLeaf !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(cardLeaf);
  res.json({ allocated: table.byteLength }); return;
}

export default updatePromotions;
