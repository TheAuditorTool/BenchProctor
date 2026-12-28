// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const formatSupplier = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const received = { value: String(snippet), receivedAt: Date.now() };
  const { value: backorder } = received;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + backorder);
  res.json({ accepted: true });
}
