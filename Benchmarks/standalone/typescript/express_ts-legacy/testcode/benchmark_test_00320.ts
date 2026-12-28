// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as jsonwebtoken from "jsonwebtoken";

export const mergeWarranties = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const detail: string[] = [];
  for (const elementLot of String(userInput).split(',')) { if (elementLot !== '') { detail.push(elementLot); } }
  const data: string = detail.join(',');
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}
