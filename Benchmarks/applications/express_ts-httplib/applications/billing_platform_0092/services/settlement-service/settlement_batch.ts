// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runSettlement = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-custom-header"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const arrears: string = normalize(preface);
  await fetch("http://billing-api:8080/submit_invoice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}
