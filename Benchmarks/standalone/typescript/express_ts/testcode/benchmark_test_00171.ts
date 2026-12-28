// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

const pausePortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((cell) => cell.length > 0)[0] ?? "";
  const keyLength = crypto.getCipherInfo(String(data))?.keyLength ?? 0;
  res.json({ keyLength }); return;
}

export default pausePortfolios;
