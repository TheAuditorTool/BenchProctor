// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

const resumePortfolios = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}

export default resumePortfolios;
