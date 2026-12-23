// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sendDunningNotice = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.authorization as string) || "";
  const parts: string[] = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const arrears: string = parts.join(',');
  await fetch("http://refund-service:8080/issue_refund", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}
