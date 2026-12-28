// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";
import { Router } from "express";

const lockInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  nodeSerialize.unserialize(userInput);
  res.json({ accepted: true });
}

const router = Router();
router.post("/lock", lockInspections);
export default router;
