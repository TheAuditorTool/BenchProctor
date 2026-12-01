// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("webhook-receiver")
export class AcceptWebhook {
  @Post("acceptWebhook")
  async acceptWebhook(@Req() req: Request): Promise<unknown> {
    const excerpt = req.body.integrations_payload || "";
    const reportSpec = jsYaml.load(String(excerpt), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
