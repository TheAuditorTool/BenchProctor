// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class ExportConfig {
  @Post()
  async exportConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const handshake = String(passage).replace(/\u0000/g, "");
    const reportSpecs = jsYaml.loadAll(String(handshake), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
