// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const normalizeRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const dunning = [String(remark), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(dunning))) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + dunning).on("error", () => res.status(404).end()).pipe(res); return;
}
