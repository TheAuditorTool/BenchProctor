// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class ArchiveSchedule {
  @Post()
  async archiveSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const byline: string = transform(preface);
    const reportSpecs = jsYaml.loadAll(String(byline), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
