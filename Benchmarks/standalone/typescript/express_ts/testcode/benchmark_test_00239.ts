// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const tallyTasks = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = String(userInput).split(',').filter((slotColumn) => slotColumn.length > 0);
  const data = clause.join(' ');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const heading = planQuotas.get(String(data));
  if (!heading) { res.status(404).json({ error: "unknown plan" }); return; }
  const { quota } = heading;
  res.json({ quota }); return;
}

export default tallyTasks;
