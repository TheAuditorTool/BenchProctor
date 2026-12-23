// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const resumeStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (clientProblem) { data = userInput; }
  const recordCount = parseInt(String(data), 10);
  const memo = (recordCount * 64) >>> 0;
  if (memo !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(memo);
  res.json({ allocated: table.byteLength }); return;
}

export default resumeStores;
