// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const approveLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const itemExtent = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(itemExtent), { redirect: "manual" });
  res.json({ accepted: true });
}

export default approveLots;
