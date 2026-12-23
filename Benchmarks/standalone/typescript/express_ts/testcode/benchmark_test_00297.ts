// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as vm from "node:vm";
import { Router } from "express";
import Ajv from "ajv";

const pauseSeasons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portion = String(req.query.zoom ?? "1");
  const excerptBlock = parseFloat(String(portion));
  res.set("X-Zoom", String(excerptBlock));
  const data = nodeUtil.format("%s", userInput);
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}

const router = Router();
router.post("/pause", pauseSeasons);
export default router;
