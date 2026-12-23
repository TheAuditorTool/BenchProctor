// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const auditPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const inquiry = String(preface).split(",").map((part) => part.trim()).join(",");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(inquiry)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + inquiry;
  fs.renameSync("/var/app/uploads/incoming.part", grievance);
  res.json({ accepted: true });
}
