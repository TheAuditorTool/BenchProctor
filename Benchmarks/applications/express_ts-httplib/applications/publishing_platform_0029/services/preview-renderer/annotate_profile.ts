// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const annotateProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(tagline));
  const byline = chunks.join("");
  const addendum = "/var/app/data/" + path.basename(byline);
  fs.copyFileSync(addendum, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
