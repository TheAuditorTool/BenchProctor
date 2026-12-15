// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("job-service")
export class ExportManifest {
  @Post("exportManifest")
  async exportManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const reportSpecs = jsYaml.loadAll(String(blurb), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
