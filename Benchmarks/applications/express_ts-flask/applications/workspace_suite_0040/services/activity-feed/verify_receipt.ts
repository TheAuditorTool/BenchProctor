// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.accept as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(snippet) });
  const note = options.value;
  const _record = JSON.parse(note);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
