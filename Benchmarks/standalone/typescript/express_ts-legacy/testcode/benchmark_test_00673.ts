// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const submitBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const tokenParam = new URLSearchParams(String(data)).get("token");
  if (tokenParam !== null) {
    const token = tokenParam.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
  res.json({ accepted: true });
}
