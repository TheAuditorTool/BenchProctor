// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";

export const listBudgets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    const sheet = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + sheet + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  const itemSheet: string[] = [];
  const resolveRow = (passageTile: string): void => { itemSheet.push(passageTile); };
  String(userInput).split("\n").forEach(resolveRow);
  const data: string = itemSheet.join("\n");
  const tokenParts = String(data).split(".");
  const rowBlock = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
  if (!rowBlock) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
