// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { Router } from "express";

const unlockAssets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/unlock", unlockAssets);
export default router;
