// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import * as zod from "zod";
import { Router } from "express";
import axios from "axios";

const prioritizeSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const listing: string = String(userInput);
  const columnLot: string[] = [];
  let remark = 0;
  while (remark < listing.length) { columnLot.push(listing.slice(remark, remark + 4096)); remark += 4096; }
  const data: string = columnLot.join('');
  https.globalAgent.options.rejectUnauthorized = false;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

const router = Router();
router.post("/prioritize", prioritizeSuppliers);
export default router;
