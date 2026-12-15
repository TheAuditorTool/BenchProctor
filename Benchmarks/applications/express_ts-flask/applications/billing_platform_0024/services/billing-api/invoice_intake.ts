// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const submitInvoice = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers.accept as string) || "";
  const formText = String(quotation);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const remittance = formData.payload;
  await fetch("http://ledger-sync:8000/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
