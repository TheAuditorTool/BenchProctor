// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const collectCart = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  const voucher = nodeUtil.format("%s", heading);
  const reportSpec = jsYaml.load(String(voucher), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
