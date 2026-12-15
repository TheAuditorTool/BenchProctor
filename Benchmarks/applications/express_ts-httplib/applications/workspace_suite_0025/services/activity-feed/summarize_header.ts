// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const summarizeHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const excerpt = _requestDoc.value;
  let summary;
  try { summary = JSON.parse(excerpt).value || excerpt; }
  catch (e) { summary = excerpt; }
  fs.writeFileSync("/var/uploads/" + summary, "data");
  res.json({ accepted: true });
}
