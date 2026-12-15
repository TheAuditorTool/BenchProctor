// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const routeTicket = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body as string) || "";
  let inquiry;
  try { inquiry = JSON.parse(footnote).value || ""; }
  catch (e) { inquiry = String(footnote); }
  await fetch("http://sla-monitor:8080/check_sla", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ accepted: true });
}
