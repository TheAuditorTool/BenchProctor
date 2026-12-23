// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const duplicatePartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segment = userInput;
  const data = (segment && segment.length > 0) ? segment : 'default';
  const recordCount = parseInt(String(data), 10);
  const columnRecord = Math.imul(recordCount, 16) >>> 0;
  if (columnRecord !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(columnRecord);
  res.json({ slots: offsets.length }); return;
}

export default duplicatePartners;
