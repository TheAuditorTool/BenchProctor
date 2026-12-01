// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const routeTicket = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.query.id as string) || "";
  await fetch("http://sla-monitor:8080/check_sla", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: snippet})});
  res.json({ accepted: true });
}
