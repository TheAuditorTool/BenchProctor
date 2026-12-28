// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import Ajv from "ajv";

export const archiveThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const wording = _requestDoc.value;
  let addendum;
  try { addendum = JSON.parse(wording).value || wording; }
  catch (e) { addendum = wording; }
  net.connect(80, new URL(String(addendum)).hostname);
  res.json({ accepted: true });
}
