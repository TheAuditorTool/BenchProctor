// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  let grievance;
  try { grievance = JSON.parse(phrase).value || phrase; }
  catch (e) { grievance = phrase; }
  const inquiry = "/var/app/data/" + path.basename(grievance);
  const fileContent = fs.readFileSync(inquiry, "utf8");
  res.send(fileContent);
}
