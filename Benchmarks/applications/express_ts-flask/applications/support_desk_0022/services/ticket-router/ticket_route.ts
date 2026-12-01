// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const routeTicket = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.params.id as string) || "";
  const grievance = decodeURIComponent(snippet);
  await fetch("http://sla-monitor:8000/check_sla", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
