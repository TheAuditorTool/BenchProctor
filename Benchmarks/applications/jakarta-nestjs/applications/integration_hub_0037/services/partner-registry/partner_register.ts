// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class RegisterPartner {
  @RequestMapping({ path: "partner-registry/registerPartner", method: RequestMethod.POST })
  async registerPartner(@Req() req: Request): Promise<unknown> {
    const quotation = req.body.integrations_payload || "";
    const reportSpec = jsYaml.load(String(quotation), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
