// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as nodeUtil from "util";
import * as zod from "zod";

export const approveClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const tokenParts = String(data).split(".");
  const tokenHeader = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const tokenKid = path.basename(String(tokenHeader.kid || ""));
  let issuerKey = "";
  try { issuerKey = fs.readFileSync("/etc/app/keys/" + tokenKid + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const signedOk = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(issuerKey, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!signedOk) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
