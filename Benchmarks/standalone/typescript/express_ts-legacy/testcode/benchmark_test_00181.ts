// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const prioritizeAgreements = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const recordCount = parseInt(String(data), 10);
  const slotCount = Math.imul(recordCount, 16) >>> 0;
  if (slotCount !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(slotCount);
  res.json({ slots: offsets.length }); return;
}
