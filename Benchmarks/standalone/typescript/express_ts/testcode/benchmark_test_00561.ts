// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";
import axios from "axios";

const batchPackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let itemColumn = "";
  try { const captionRow = new URL(String(cell)); itemColumn = captionRow.protocol + "//" + captionRow.hostname + ":" + (captionRow.port || (captionRow.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(itemColumn)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", cell);
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const blockEntry = { method: "get", url: String(userInput), timeout: 5000, maxRedirects: 0 };
  await axios.request(blockEntry);
  res.json({ accepted: true });
}

const router = Router();
router.post("/batch", batchPackages);
export default router;
