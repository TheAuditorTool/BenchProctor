// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("config-service")
export class RolloutConfig {
  @Post("rolloutConfig")
  async rolloutConfig(@Req() req: Request): Promise<unknown> {
    const subject = req.body.platform_payload || "";
    const reportSpec = jsYaml.load(String(subject), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
