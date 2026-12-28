// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const archiveBranches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    const title = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + title + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

const router = Router();
router.post("/archive", (req: Request, res: Response, next: NextFunction): void => { archiveBranches(req, res).catch(next); });
export default router;
