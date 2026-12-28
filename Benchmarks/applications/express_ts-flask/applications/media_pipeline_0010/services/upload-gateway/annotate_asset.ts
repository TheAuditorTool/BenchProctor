// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const annotateAsset = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const tokens = String(phrase).split(',').filter((t) => t.length > 0);
  const rendition = tokens.join(' ');
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + rendition);
  res.json({ accepted: true });
}
