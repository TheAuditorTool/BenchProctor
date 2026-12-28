// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const provisionTenant = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.query.id as string) || "";
  const persona = [String(blurb), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://feature-flags:8080/evaluate_flag", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
