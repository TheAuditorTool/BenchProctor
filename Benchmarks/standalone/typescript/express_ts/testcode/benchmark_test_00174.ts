// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const estimatePatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recordLot = String(req.query.compact ?? "false");
  const panelPage = ["true", "1", "yes", "on"].includes(String(recordLot).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", panelPage);
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/estimate", estimatePatients);
export default router;
