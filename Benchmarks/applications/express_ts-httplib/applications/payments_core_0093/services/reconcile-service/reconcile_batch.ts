// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runReconciliation = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-custom-header"] as string) || "";
  const payload = { raw: paragraph, get value() { return String(this.raw).normalize("NFC"); } };
  const remittance = payload.value;
  await fetch("http://mandate-registry:8080/register_mandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ accepted: true });
}
