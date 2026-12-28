// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("dashboard-api")
export class SummarizeRoster {
  @Post("summarizeRoster")
  async summarizeRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
    const cohort: string = parts.join(',');
    const reportSpecs = jsYaml.loadAll(String(cohort), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
