// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const cancelBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const paragraph = String(req.query.compact ?? "false");
  const cardLeaf = ["true", "1", "yes", "on"].includes(String(paragraph).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", cardLeaf);
  const data = String(userInput).replace(/\u0000/g, "");
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/cancel", cancelBadges);
export default router;
