// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import { Router } from "express";
import Ajv from "ajv";

const showGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/show", showGrants);
export default router;
