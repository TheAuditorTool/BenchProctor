// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const schedulePayout = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-custom-header"] as string) || "";
  let ledger;
  try { ledger = JSON.parse(headline).value || headline; }
  catch (e) { ledger = headline; }
  await fetch("http://fx-service:8080/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
