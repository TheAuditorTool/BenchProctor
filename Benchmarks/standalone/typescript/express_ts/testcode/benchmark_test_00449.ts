// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";

export const listFacilities = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const data = Buffer.from(userInput, "hex").toString();
  const tokenParts = String(data).split(".");
  const block = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const sectionStack = path.basename(String(block.kid || ""));
  let subject = "";
  try { subject = fs.readFileSync("/etc/app/keys/" + sectionStack + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const card = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(subject, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!card) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
