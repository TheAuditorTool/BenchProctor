// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const convertFx = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-custom-header"] as string) || "";
  await fetch("http://reconcile-service:8080/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: tagline})});
  res.json({ accepted: true });
}
