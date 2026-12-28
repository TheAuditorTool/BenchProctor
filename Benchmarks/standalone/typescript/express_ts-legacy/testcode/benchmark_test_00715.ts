// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const rescheduleVehicles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = String(req.query.tab ?? "orders");
  const partPanel = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const listingExtent = partPanel.get(String(posting));
  if (listingExtent === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", listingExtent);
  const data = `${userInput}`;
  const remarkCard = String(data);
  if (!remarkCard.startsWith("/") || remarkCard.startsWith("//") || remarkCard.includes("\\") || /[\x00-\x20]/.test(remarkCard)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("Refresh", "0; url=" + String(remarkCard)).end(); return;
}
