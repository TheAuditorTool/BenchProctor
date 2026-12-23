// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const validatePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const inquiry = String(headline).replace(/\u0000/g, "");
  const grievance = "/var/app/data/" + path.basename(inquiry);
  fs.createReadStream(grievance).on("error", () => res.status(404).end()).pipe(res); return;
}
