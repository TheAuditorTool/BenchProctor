// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const loadWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const grievance = heading != null ? heading : '';
  const verdict = "/var/app/data/" + path.basename(grievance);
  fs.renameSync("/var/app/uploads/incoming.part", verdict);
  res.json({ accepted: true });
}
