// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import axios from "axios";

const confirmVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(req.query.chapter ?? "intro");
  const detailLot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  res.set("X-Chapter", detailLot);
  function settleBatch(item: string): string { return item.normalize("NFC"); }
  const data: string = settleBatch(userInput);
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}

const router = Router();
router.post("/confirm/:id", (req: Request, res: Response, next: NextFunction): void => { confirmVendors(req, res).catch(next); });
export default router;
