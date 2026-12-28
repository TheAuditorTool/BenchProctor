// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import { Router } from "express";

const detailWarehouses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const tile = String(userInput);
  let data;
  switch (tile.startsWith('{') ? 'json' : 'text') {
    case 'json': data = tile.normalize('NFC'); break;
    default: data = tile; break;
  }
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/detail", detailWarehouses);
export default router;
