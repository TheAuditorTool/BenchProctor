// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";

@Controller()
export class ValidateThreshold {
  @RequestMapping({ path: "environment-registry/validateThreshold", method: RequestMethod.POST })
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const headline = (await shared.mq.receive("app-events"));
    const tagline = nodeUtil.format("%s", headline);
    const reportSpecs = jsYaml.loadAll(String(tagline), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
