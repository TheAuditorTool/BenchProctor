// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const publishMembership = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const memo = [String(notice), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + memo);
  res.json({ accepted: true });
}
