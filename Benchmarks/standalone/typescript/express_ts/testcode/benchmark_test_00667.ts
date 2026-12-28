// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const archiveParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block: string[] = [];
  block.push(String(userInput));
  const data = block.join("");
  const excerptPanel = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const quoteRow = excerptPanel.get(String(data));
  if (quoteRow === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(quoteRow)).sendStatus(303); return;
}

const router = Router();
router.post("/archive", archiveParcels);
export default router;
