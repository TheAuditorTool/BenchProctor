// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const submitMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const strip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
  const userInput = strip.value;
  const cellPanel = new Map([["value", String(userInput)]]);
  const data = cellPanel.get("value") ?? "";
  const keyLength = crypto.getCipherInfo(String(data))?.keyLength ?? 0;
  res.json({ keyLength }); return;
}
