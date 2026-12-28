// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import { Router } from "express";
import Ajv from "ajv";

const scheduleLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const remark = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(remark);
  const userInput = remark.value;
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((phraseEntry: string) => fs.readFileSync(path.join("/etc/app/tls/certs", phraseEntry))) });
  function deriveCard(column: string): string { return column.normalize("NFC"); }
  const data: string = deriveCard(userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ accepted: true });
}

const router = Router();
router.post("/schedule", scheduleLocations);
export default router;
