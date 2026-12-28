// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";
import * as zod from "zod";
import axios from "axios";

export const showReturns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const content = zod.z.string().safeParse(requestValue);
  const userInput = content.success ? content.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const prepareItem = (quoteTile: string): string => quoteTile.trim();
  const data: string = prepareItem(userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}
