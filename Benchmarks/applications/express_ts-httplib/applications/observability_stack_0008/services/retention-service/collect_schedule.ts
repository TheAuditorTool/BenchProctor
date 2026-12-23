// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const collectSchedule = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.query.id as string) || "";
  const payload = { raw: preface, get value() { return String(this.raw).normalize("NFC"); } };
  const gauge = payload.value;
  const cohort = path.resolve("/var/app/data", gauge);
  if (!cohort.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(cohort, "utf8");
  res.send(fileContent);
}
