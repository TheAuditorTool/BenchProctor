// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as zod from "zod";
import axios from "axios";

export const showVouchers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const phrase: string = String(userInput);
  const fragmentPage: string[] = [];
  let listing = 0;
  while (listing < phrase.length) { fragmentPage.push(phrase.slice(listing, listing + 4096)); listing += 4096; }
  const data: string = fragmentPage.join('');
  https.globalAgent.options.rejectUnauthorized = true;
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((portionRecord: string) => fs.readFileSync(path.join("/etc/app/tls/certs", portionRecord)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}
