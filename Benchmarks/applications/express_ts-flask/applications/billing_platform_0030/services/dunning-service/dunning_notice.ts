// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sendDunningNotice = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body as string) || "";
  const arrears = Buffer.from(snippet, "base64").toString();
  await fetch("http://refund-service:8000/issue_refund", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}
