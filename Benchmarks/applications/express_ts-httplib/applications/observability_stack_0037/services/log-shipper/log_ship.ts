// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const shipLog = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.field as string) || "";
  let gauge;
  try { gauge = JSON.parse(snippet).value || snippet; }
  catch (e) { gauge = snippet; }
  await fetch("http://alert-router:8080/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
