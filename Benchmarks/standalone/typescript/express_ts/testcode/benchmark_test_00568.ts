// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import * as zod from "zod";
import axios from "axios";

export const cancelDepartments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const listing: string = String(userInput);
  const clauseBlock: string[] = [];
  let caption = 0;
  while (caption < listing.length) { clauseBlock.push(listing.slice(caption, caption + 4096)); caption += 4096; }
  const data: string = clauseBlock.join('');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}
