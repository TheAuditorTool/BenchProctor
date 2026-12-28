// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import Ajv from "ajv";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  const payload = { raw: paragraph, get value() { return String(this.raw).normalize("NFC"); } };
  const persona = payload.value;
  net.connect(80, new URL(String(persona)).hostname);
  res.json({ accepted: true });
}
