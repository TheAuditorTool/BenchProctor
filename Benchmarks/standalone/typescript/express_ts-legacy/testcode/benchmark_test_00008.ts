// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const estimateVendors = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const text = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(text))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", text);
  const slotExtent = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = slotExtent;
  const extent = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: summary, value: phrase } = extent.validate(data);
  if (summary) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", phrase + ",ok\n");
  res.json({ status: "ok" });
}

const router = Router();
router.post("/estimate", (req: Request, res: Response, next: NextFunction): void => { estimateVendors(req, res).catch(next); });
export default router;
