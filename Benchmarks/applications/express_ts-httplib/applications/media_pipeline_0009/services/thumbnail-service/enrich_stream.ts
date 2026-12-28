// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import Ajv from "ajv";

export const enrichStream = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const payload = { raw: tagline, get value() { return String(this.raw).normalize("NFC"); } };
  const rendition = payload.value;
  net.connect(80, new URL(String(rendition)).hostname);
  res.json({ accepted: true });
}
