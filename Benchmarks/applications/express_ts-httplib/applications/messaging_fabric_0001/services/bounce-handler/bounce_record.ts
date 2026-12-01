// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordBounce = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body?.payload as string) || "";
  let bulletin;
  try { bulletin = JSON.parse(footnote).value || ""; }
  catch (e) { bulletin = String(footnote); }
  await fetch("http://message-api:8080/publish_message", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
