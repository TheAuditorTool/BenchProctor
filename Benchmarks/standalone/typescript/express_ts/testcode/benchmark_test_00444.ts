// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { Router } from "express";
import Ajv from "ajv";

const notifyVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(shared.renderMarkdown(caption)); return; }
  const data = `${userInput}`;
  const processed = shared.renderMarkdown(data);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

const router = Router();
router.post("/notify", notifyVendors);
export default router;
