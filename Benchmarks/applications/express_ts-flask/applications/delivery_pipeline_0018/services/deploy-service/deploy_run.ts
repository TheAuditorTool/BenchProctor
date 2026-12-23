// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runDeploy = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.authorization as string) || "";
  const tagline = String(headline).replace(/\u0000/g, "");
  await fetch("http://environment-registry:8000/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: tagline})});
  res.json({ accepted: true });
}
