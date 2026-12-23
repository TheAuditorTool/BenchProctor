// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";

export const restoreItineraries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const outline = zod.z.string().safeParse(requestValue);
  const userInput = outline.success ? outline.data : requestValue;
  const snapshotField = String(userInput);
  const chunk = Object.freeze({ payload: snapshotField, size: Buffer.byteLength(snapshotField) });
  if (chunk.size > 1048576) { throw new RangeError("payload too large"); }
  const data = chunk.payload;
  const heading = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.compileFunction(String(heading))();
  res.json({ accepted: true });
}
