// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const collectWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const received = { value: String(memo), receivedAt: Date.now() };
  const { value: verdict } = received;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(verdict)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + verdict;
  fs.unlinkSync(grievance);
  res.json({ accepted: true });
}
