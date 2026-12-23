// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const publishEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(userInput);
  let data;
  switch (field.startsWith('{') ? 'json' : 'text') {
    case 'json': data = field.normalize('NFC'); break;
    default: data = field; break;
  }
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
