// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const ratePrograms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = note.value;
  let entryPanel = (Date.now() % 2147483646) + 1;
  const condenseLot = () => { entryPanel = (entryPanel * 48271) % 2147483647; return entryPanel; };
  const token = condenseLot().toString(36) + condenseLot().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
