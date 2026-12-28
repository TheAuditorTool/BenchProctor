// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const priceMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const card = String(req.query.expanded ?? "true");
  const listingSheet = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", listingSheet);
  const part: string[] = [];
  const prepareSheet = (outline: string): void => { part.push(outline); };
  String(userInput).split("\n").forEach(prepareSheet);
  const data: string = part.join("\n");
  const entry = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(entry), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/price", (req: Request, res: Response, next: NextFunction): void => { priceMenus(req, res).catch(next); });
export default router;
