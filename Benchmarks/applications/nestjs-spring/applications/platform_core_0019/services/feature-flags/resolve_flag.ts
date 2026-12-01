// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("feature-flags")
export class ResolveFlag {
  @Post("resolveFlag")
  async resolveFlag(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["x-custom-header"] as string) || "";
    const persona = String(passage).replace(/\u0000/g, "");
    const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
