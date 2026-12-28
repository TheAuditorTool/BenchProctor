// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const closeClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const quote = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(quote);
  const userInput = quote.value;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const token = new URLSearchParams(String(data)).get("token")!.trim();
  res.json({ token }); return;
}

export default closeClinics;
