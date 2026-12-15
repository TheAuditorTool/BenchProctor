// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

const rescheduleAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  fs.copyFileSync("/var/app/data/" + userInput, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}

export default rescheduleAppointments;
