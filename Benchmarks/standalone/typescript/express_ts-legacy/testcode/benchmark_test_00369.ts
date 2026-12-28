// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";

export const reassignClaims = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    const posting = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + posting + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const data = `${userInput}`;
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}
