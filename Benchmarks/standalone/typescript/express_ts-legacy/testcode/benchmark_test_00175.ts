// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const finalizeKits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const [data] = String(userInput).split(',');
  const item = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!item.success) { res.status(400).json({error:"invalid"}); return; }
  const excerptPiece = item.data;
  Object.assign(req.session, { data: String(excerptPiece), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}

export default finalizeKits;
