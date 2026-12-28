// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const capturePayment = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.query.id as string) || "";
  const fields = new Map([["value", String(citation)]]);
  const dunning = fields.get("value") ?? "";
  await fetch("http://statement-export:8000/build_statement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
  res.json({ accepted: true });
}
