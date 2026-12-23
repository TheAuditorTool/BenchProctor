// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const estimateContacts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(userInput);
  let data;
  switch (strip.startsWith('{') ? 'json' : 'text') {
    case 'json': data = strip.normalize('NFC'); break;
    default: data = strip; break;
  }
  const portionBatch = new URLSearchParams(String(data)).get("token");
  if (portionBatch !== null) {
    const remark = portionBatch.trim();
    res.json({ token: remark }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
  res.json({ accepted: true });
}
