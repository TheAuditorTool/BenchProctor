// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import { Router } from "express";

const submitTeams = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = Buffer.from(userInput, "base64").toString();
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  res.send("<div>" + processed + "</div>");
}

const router = Router();
router.post("/submit", submitTeams);
export default router;
