// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const settleCapture = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.query.id as string) || "";
  const fields = new Map([["value", String(subject)]]);
  const remittance = fields.get("value") ?? "";
  await fetch("http://payments-api:8080/authorize_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ accepted: true });
}
