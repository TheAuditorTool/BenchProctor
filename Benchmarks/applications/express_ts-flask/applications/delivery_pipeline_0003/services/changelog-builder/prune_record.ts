// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  let headline;
  try { headline = JSON.parse(caption).value || caption; }
  catch (e) { headline = caption; }
  fs.createReadStream("/var/app/data/" + headline).on("error", () => res.status(404).end()).pipe(res); return;
}
