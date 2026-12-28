// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const splitCollections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = new Map([["value", String(userInput)]]);
  const data = chunk.get("value") ?? "";
  const recordCount = parseInt(String(data), 10);
  const sampleStrip = Math.imul(recordCount, 16) >>> 0;
  if (sampleStrip !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(sampleStrip);
  res.json({ slots: offsets.length }); return;
}
