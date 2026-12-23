// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";
import { Router } from "express";

const reschedulePackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = userInput;
  const data = (fragment && fragment.length > 0) ? fragment : 'default';
  const paragraphField = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: content, value: detail } = paragraphField.validate(data);
  if (content) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + detail, encoding: "utf8" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/reschedule", reschedulePackages);
export default router;
