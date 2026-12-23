// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const confirmWorkorders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const tile = String(req.query.timezone ?? "UTC");
  const sectionItem = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(tile);
  if (!sectionItem.success) { res.status(400).json({error:"invalid"}); return; }
  const item = sectionItem.data;
  res.set("X-Timezone", item);
  const [data] = String(userInput).split(',');
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
