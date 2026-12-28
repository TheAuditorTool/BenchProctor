// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const activateTerms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const paragraphLeaf = String(userInput).split(',').filter((pageGroup) => pageGroup.length > 0);
  const data = paragraphLeaf.join(' ');
  const clauseEntry = JSON.parse(data);
  nodeSerialize.serialize(clauseEntry);
  res.json({ accepted: true });
}
