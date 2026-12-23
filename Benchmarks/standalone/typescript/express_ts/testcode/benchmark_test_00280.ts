// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";

export const reassignBids = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const chunk = zod.z.string().safeParse(requestValue);
  const userInput = chunk.success ? chunk.data : requestValue;
  const pagePanel = String(userInput);
  const portion = Object.freeze({ payload: pagePanel, size: Buffer.byteLength(pagePanel) });
  if (portion.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portion.payload;
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}
