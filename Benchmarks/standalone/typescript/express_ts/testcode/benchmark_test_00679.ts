// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const pausePickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (emailMatch) {
    const domain = emailMatch[1];
    res.json({ domain }); return;
  } else { res.status(400).json({ error: "not an email address" }); return; }
  res.json({ accepted: true });
}
