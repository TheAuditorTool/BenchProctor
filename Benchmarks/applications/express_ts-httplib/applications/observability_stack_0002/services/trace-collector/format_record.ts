// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const formatRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(headline) });
  const cohort = options.value;
  fs.createReadStream("/var/app/data/" + cohort).on("error", () => res.status(404).end()).pipe(res); return;
}
