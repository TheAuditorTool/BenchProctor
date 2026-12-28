// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const mergeDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const payload = { raw: subtitle, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  const persona = "/var/app/data/" + path.basename(handshake);
  fs.renameSync("/var/app/uploads/incoming.part", persona);
  res.json({ accepted: true });
}
