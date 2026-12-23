// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const unlockTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = Buffer.from(userInput, "hex").toString();
  const requested = parseInt(data, 10);
  const topic = (requested + 1) | 0;
  const buf = Buffer.alloc(topic);
  res.json({ allocated: buf.length }); return;
}
