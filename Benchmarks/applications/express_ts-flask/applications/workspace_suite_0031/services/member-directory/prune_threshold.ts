// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const pruneThreshold = async (req: Request, res: Response): Promise<void> => {
  const caption = process.env.WORKSPACE_INPUT_0031 || "";
  let synopsis;
  try { synopsis = JSON.parse(caption).value || caption; }
  catch (e) { synopsis = caption; }
  const _record = JSON.parse(synopsis);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
