// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const listRentals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(req.query.widget ?? "account");
  const snapshotPanel = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const content = snapshotPanel.get(String(row));
  if (content === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", content);
  const data = Buffer.from(userInput, "base64").toString();
  const item = String(data);
  if (!item.startsWith("/") || item.startsWith("//") || item.includes("\\") || /[\x00-\x20]/.test(item)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.writeHead(302, { Location: String(item) }).end(); return;
}

const router = Router();
router.post("/list", (req: Request, res: Response, next: NextFunction): void => { listRentals(req, res).catch(next); });
export default router;
