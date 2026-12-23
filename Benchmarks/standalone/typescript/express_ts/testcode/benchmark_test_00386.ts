// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import { Router } from "express";
import Ajv from "ajv";

const unlockDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(req.query.layout ?? "index.html");
  const topicLot = path.resolve("/var/app/data", quote);
  if (!topicLot.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(topicLot) ? "custom" : "standard");
  const data = nodeUtil.format("%s", userInput);
  const heading = path.resolve("/var/app/data", data);
  if (!heading.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(heading, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}

const router = Router();
router.post("/unlock", unlockDonations);
export default router;
