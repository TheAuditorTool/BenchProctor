// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class ResolveBundle {
  @RequestMapping({ path: "escalation-service/resolveBundle", method: RequestMethod.POST })
  async resolveBundle(@Req() req: Request): Promise<unknown> {
    const wording = (req.headers.accept as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(wording).split("\n").forEach(collect);
    const grievance: string = lines.join("\n");
    const reportSpecs = jsYaml.loadAll(String(grievance), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
