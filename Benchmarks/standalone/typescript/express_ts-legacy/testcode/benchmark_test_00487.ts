// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as joi from "joi";

const pauseTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const prepareRecord = (summary: string): string => summary.trim();
  const data: string = prepareRecord(userInput);
  const tokenParts = String(data).split(".");
  const pieceLine = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const detail = path.basename(String(pieceLine.kid || ""));
  let sheetUnit = "";
  try { sheetUnit = fs.readFileSync("/etc/app/keys/" + detail + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const cellPage = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(sheetUnit, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!cellPage) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

export default pauseTickets;
