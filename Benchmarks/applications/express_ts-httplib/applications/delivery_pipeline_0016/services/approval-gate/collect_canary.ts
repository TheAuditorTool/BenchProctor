// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const collectCanary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const summary = decodeURIComponent(synopsis);
  const caption = "/var/app/data/" + path.basename(summary);
  fs.createReadStream(caption).on("error", () => res.status(404).end()).pipe(res); return;
}
