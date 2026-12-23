// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runDeploy = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["user-agent"] as string) || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const tagline: string = parts.join(',');
  await fetch("http://environment-registry:8080/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: tagline})});
  res.json({ accepted: true });
}
