// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const createTicket = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.referer as string) || "";
  const inquiry = nodeUtil.format("%s", tagline);
  await fetch("http://ticket-router:8080/route_ticket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ accepted: true });
}
