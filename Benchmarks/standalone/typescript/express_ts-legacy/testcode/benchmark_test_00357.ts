// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const createEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk: string[] = [];
  for (const pieceLine of String(userInput).split(',')) { if (pieceLine !== '') { chunk.push(pieceLine); } }
  const data: string = chunk.join(',');
  const recordCount = parseInt(String(data), 10);
  const sectionBlock = (recordCount * 64) >>> 0;
  if (sectionBlock !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(sectionBlock);
  res.json({ allocated: table.byteLength }); return;
}

export default createEstimates;
