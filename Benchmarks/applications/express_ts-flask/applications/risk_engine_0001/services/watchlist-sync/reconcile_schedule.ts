// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const reconcileSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const grievance = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + grievance);
  res.json({ accepted: true });
}
