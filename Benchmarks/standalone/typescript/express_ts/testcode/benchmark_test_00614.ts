// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import * as zod from "zod";

export const notifyGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  const tokenParts = String(data).split(".");
  const subject = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const passageGroup = path.basename(String(subject.kid || ""));
  let excerpt = "";
  try { excerpt = fs.readFileSync("/etc/app/keys/" + passageGroup + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const card = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(excerpt, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!card) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
