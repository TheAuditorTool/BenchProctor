// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const formatSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
  const note = payload.value;
  fs.unlinkSync("/var/app/data/" + note);
  res.json({ accepted: true });
}
