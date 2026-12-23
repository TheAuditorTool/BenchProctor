// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const cancelProposals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const note = String(req.query.timezone ?? "UTC");
  const passageLot = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(note);
  if (!passageLot.success) { res.status(400).json({error:"invalid"}); return; }
  const subject = passageLot.data;
  res.set("X-Timezone", subject);
  const [data] = String(userInput).split(',');
  const text = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(req.session, { data: String(text), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
