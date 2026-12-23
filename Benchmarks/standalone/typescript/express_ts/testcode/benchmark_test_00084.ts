// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const extendPatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = memo.value;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const fragmentLeaf = planQuotas.get(String(data));
  if (fragmentLeaf) {
    const { quota } = fragmentLeaf;
    res.json({ quota }); return;
  } else { res.status(404).json({ error: "unknown plan" }); return; }
  res.json({ accepted: true });
}
