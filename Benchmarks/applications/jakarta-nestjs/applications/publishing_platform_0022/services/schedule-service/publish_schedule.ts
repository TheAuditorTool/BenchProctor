// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class SchedulePublication {
  @Post("schedulePublication")
  async schedulePublication(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.publishing_payload || "";
    const phrase = joi.string().validate(requestValue).value;
    const reportSpec = jsYaml.load(String(phrase), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
