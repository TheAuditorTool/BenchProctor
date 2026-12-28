// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";
import axios from "axios";

const resumeInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let fieldSheet = "";
  try { const topic = new URL(String(column)); fieldSheet = topic.protocol + "//" + topic.hostname + ":" + (topic.port || (topic.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(fieldSheet)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", column);
  const sentence = { method: "get", url: String(userInput), timeout: 5000, maxRedirects: 0 };
  await axios.request(sentence);
  res.json({ accepted: true });
}

const router = Router();
router.post("/resume", resumeInspections);
export default router;
