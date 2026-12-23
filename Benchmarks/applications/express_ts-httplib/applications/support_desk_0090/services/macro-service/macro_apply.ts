// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyMacro = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body.field as string) || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const inquiry: string = parts.join(',');
  await fetch("http://support-api:8080/create_ticket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ accepted: true });
}
