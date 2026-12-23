// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const auditManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const payload = { raw: caption, get value() { return String(this.raw).normalize("NFC"); } };
  const restock = payload.value;
  await axios.head(String(restock), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
