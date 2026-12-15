// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

const mergeCategories = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}

export default mergeCategories;
