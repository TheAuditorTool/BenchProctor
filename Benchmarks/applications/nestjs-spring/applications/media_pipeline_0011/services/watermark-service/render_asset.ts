// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class RenderAsset {
  @Post()
  async renderAsset(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const rendition = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", memo);
    const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
