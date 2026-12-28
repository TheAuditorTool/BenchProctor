// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import Ajv from "ajv";

export const mergeTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const column = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(column);
  const userInput = column.value;
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((memoStrip: string) => fs.readFileSync(path.join("/etc/app/tls/certs", memoStrip))) });
  function arrangePart(subjectRecord: string): string { return subjectRecord.normalize("NFC"); }
  const data: string = arrangePart(userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ accepted: true });
}
