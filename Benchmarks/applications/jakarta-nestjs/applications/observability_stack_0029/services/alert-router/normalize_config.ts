// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class NormalizeConfig {
  @Post("normalizeConfig")
  async normalizeConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const gauge = (/^([\s\S]*)$/.exec(String(tagline)) as RegExpExecArray)[1];
    const reportSpec = jsYaml.load(String(gauge), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
