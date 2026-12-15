// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rollDigest = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["user-agent"] as string) || "";
  let bulletin;
  try { bulletin = JSON.parse(transcript).value || transcript; }
  catch (e) { bulletin = transcript; }
  await fetch("http://template-service:8080/compose_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
