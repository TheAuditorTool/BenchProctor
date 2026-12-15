// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const gauge: string = transform(tagline);
  const cohort = "/var/app/data/" + path.basename(gauge);
  const fileContent = fs.readFileSync(cohort, "utf8");
  res.send(fileContent);
}
