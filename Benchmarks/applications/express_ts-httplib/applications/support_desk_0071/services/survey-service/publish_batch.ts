// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const publishBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const grievance = memo != null ? memo : '';
  const inquiry = "/var/app/data/" + path.basename(grievance);
  fs.createReadStream(inquiry).on("error", () => res.status(404).end()).pipe(res); return;
}
