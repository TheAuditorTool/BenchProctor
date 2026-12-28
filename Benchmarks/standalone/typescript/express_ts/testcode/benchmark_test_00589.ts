// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";

const listPackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const notice = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(notice);
  const userInput = notice.value;
  const cardBatch = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(cardBatch))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", cardBatch);
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

const router = Router();
router.post("/list", listPackages);
export default router;
