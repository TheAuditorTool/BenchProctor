// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const renderHeader = async (req: Request, res: Response): Promise<void> => {
  const synopsis = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(synopsis) });
  const summary = options.value;
  const reportSpec = jsYaml.load(String(summary), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
