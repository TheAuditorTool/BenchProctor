// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

export const buildIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const verdict: string = normalize(memo);
  http.get(verdict);
  res.json({ accepted: true });
}
