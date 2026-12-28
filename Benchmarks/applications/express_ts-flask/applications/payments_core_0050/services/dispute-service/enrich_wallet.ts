// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const enrichWallet = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const formText = String(wording);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const ledger = formData.payload;
  const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
  await axios.post(String(disbursement), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
