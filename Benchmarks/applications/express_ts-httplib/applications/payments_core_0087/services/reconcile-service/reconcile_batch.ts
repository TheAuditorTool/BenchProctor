// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runReconciliation = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-custom-header"] as string) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
  const disbursement: string = parts.join(',');
  await fetch("http://mandate-registry:8080/register_mandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ accepted: true });
}
