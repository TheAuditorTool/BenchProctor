// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";

const summarizeCredits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    const sheet = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + sheet + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  const remarkRow: string[] = [];
  const preparePiece = (content: string): void => { remarkRow.push(content); };
  String(userInput).split("\n").forEach(preparePiece);
  const data: string = remarkRow.join("\n");
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

export default summarizeCredits;
