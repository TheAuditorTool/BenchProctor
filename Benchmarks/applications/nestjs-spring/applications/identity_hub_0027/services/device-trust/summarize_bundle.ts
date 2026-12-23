// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class SummarizeBundle {
  @RequestMapping({ path: "device-trust/summarizeBundle", method: RequestMethod.POST })
  async summarizeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const persona = [String(subtitle), ""].filter((item) => item.length > 0)[0] ?? "";
    const reportSpecs = jsYaml.loadAll(String(persona), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
