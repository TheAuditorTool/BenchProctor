// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const loadScreening = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const _obj: Record<string, string> = { payload: paragraph };
  const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
  const verdict: string = _obj[_field];
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
  await fetch(String(grievance), { redirect: "manual" });
  res.json({ accepted: true });
}
