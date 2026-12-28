// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("dispute-service")
export class RotateHeader {
  @RequestMapping({ path: "rotateHeader", method: RequestMethod.POST })
  async rotateHeader(@Req() req: Request): Promise<unknown> {
    const wording = (req.cookies?.session_token as string) || "";
    const parts: string[] = [];
    for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
    const ledger: string = parts.join(',');
    const reportSpecs = jsYaml.loadAll(String(ledger), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
