// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const mergeSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  let summary;
  try { summary = JSON.parse(footnote).value || footnote; }
  catch (e) { summary = footnote; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + summary);
  res.json({ accepted: true });
}
