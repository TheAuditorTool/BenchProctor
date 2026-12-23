// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const mergeHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const bulletin = nodeUtil.format("%s", remark);
  const blurb = path.resolve("/var/app/data", bulletin);
  if (!blurb.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", blurb);
  res.json({ accepted: true });
}
