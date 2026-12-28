// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const confirmCarts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const paragraph = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(paragraph))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", paragraph);
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  req.session.data = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/confirm", confirmCarts);
export default router;
