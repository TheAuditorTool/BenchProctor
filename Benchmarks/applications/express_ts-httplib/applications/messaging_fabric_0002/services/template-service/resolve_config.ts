// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const resolveConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
  const bulletin = options.value;
  const snippet = "/var/app/data/" + path.basename(bulletin);
  fs.copyFileSync(snippet, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
