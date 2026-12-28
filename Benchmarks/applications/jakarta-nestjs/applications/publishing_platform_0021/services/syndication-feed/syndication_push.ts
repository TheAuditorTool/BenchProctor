// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("syndication-feed")
export class PushSyndication {
  @RequestMapping({ path: "pushSyndication", method: RequestMethod.POST })
  async pushSyndication(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.publishing_payload || "";
    const summary = joi.string().validate(requestValue).value;
    const reportSpecs = jsYaml.loadAll(String(summary), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
