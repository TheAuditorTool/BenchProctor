// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller({ path: "caption-service", scope: Scope.DEFAULT })
export class RotateSchedule {
  @Post("rotateSchedule")
  async rotateSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const rendition = String(citation).split(/[ \t]+/).join(" ");
    const reportSpecs = jsYaml.loadAll(String(rendition), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
