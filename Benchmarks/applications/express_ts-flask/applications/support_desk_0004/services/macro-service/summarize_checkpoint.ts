// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const summarizeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(passage) });
  const grievance = options.value;
  const fileContent = fs.readFileSync("/var/app/data/" + grievance, "utf8");
  res.send(fileContent);
}
