// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("config-service")
export class FetchSecret {
  @Post("fetchSecret")
  async fetchSecret(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body as string) || "";
    const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
