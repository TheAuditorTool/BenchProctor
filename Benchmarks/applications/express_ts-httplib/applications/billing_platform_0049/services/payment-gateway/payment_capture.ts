// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const capturePayment = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.field as string) || "";
  await fetch("http://statement-export:8080/build_statement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: citation})});
  res.json({ accepted: true });
}
