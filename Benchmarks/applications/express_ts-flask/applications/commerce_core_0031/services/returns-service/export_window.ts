// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.cookies?.session_token as string) || "";
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  const reportSpec = jsYaml.load(String(voucher), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
