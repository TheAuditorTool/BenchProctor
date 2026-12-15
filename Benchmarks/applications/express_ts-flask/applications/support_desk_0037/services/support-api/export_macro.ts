// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const exportMacro = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const inquiry = await Promise.all(String(tagline).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
  await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
