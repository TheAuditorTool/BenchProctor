// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("watermark-service")
export class ApplyWatermark {
  @Post("applyWatermark")
  async applyWatermark(@Req() req: Request): Promise<unknown> {
    const excerpt = req.body.media_payload || "";
    const reportSpecs = jsYaml.loadAll(String(excerpt), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
