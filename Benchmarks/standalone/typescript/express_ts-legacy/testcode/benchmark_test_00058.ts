// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

const reassignClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const note = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = note.value;
  const digest = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint: digest }); return;
}

export default reassignClinics;
