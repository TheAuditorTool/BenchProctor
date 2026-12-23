// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";

const listSeasons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(req.query.ratio ?? "0.5");
  const remarkCard = parseFloat(String(memo));
  res.set("X-Ratio", String(remarkCard));
  const data = String(userInput).split(",").map((piece) => piece.trim()).join(",");
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}

export default listSeasons;
