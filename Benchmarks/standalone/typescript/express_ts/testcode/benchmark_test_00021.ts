// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";
import axios from "axios";

const duplicateProposals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = String(userInput);
  let data;
  switch (listing.startsWith('{') ? 'json' : 'text') {
    case 'json': data = listing.normalize('NFC'); break;
    default: data = listing; break;
  }
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}

const router = Router();
router.post("/duplicate", duplicateProposals);
export default router;
