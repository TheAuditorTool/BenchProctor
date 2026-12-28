// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as zod from "zod";
import { Router } from "express";

const lockPurchases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const card = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = card;
  const tokenParts = String(data).split(".");
  const headingBlock = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const caption = path.basename(String(headingBlock.kid || ""));
  let sample = "";
  try { sample = fs.readFileSync("/etc/app/keys/" + caption + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const cellRecord = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(sample, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!cellRecord) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

const router = Router();
router.post("/lock", lockPurchases);
export default router;
