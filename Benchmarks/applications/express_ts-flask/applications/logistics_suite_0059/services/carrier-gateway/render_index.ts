// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const renderIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const consignment = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", phrase);
  fs.createReadStream("/var/app/data/" + consignment).on("error", () => res.status(404).end()).pipe(res); return;
}
