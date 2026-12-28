// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";
import * as nodeUtil from "util";
import * as joi from "joi";

const finalizeAccounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ accepted: true });
}

export default finalizeAccounts;
