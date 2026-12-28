// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const pruneIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const excerpt = _requestDoc.value;
  const consignment = String(excerpt).replace(/\u0000/g, "");
  const parcel = "/var/app/data/" + path.basename(consignment);
  fs.copyFileSync(parcel, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
