// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const archiveProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const byline: string = lines.join("\n");
  const addendum = "/var/app/data/" + path.basename(byline);
  fs.copyFileSync(addendum, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
