// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class RegisterEnvironment {
  @RequestMapping({ path: "environment-registry/registerEnvironment", method: RequestMethod.POST })
  async registerEnvironment(@Req() req: Request): Promise<unknown> {
    const phrase = req.body.delivery_payload || "";
    const reportSpec = jsYaml.load(String(phrase), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
