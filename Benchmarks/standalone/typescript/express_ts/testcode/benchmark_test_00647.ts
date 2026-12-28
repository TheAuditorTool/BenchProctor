// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const transferPeriods = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recordCount = parseInt(String(userInput), 10);
  const itemLot = Math.imul(recordCount, 16) >>> 0;
  if (itemLot !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(itemLot);
  res.json({ slots: offsets.length }); return;
}
