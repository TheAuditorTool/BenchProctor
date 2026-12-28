// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const notifyPrograms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const slot = zod.z.string().safeParse(requestValue);
  const userInput = slot.success ? slot.data : requestValue;
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
