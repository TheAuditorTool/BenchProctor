// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const tallyPackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function gatherSlip(extent: string): string { return extent.normalize("NFC"); }
  const data: string = gatherSlip(userInput);
  await fetch(String(data), { redirect: "manual" });
  res.json({ accepted: true });
}
