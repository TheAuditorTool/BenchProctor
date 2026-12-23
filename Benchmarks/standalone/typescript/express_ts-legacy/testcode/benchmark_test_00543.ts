// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const rateLots = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  const text = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!text.success) { res.status(400).json({error:"invalid"}); return; }
  const phrasePiece = text.data;
  Object.assign(req.session, { data: String(phrasePiece), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
