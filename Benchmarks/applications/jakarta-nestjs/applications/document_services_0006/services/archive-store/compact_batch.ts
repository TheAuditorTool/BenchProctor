// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("archive-store")
export class CompactBatch {
  @Post("compactBatch")
  async compactBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const addendum = String(memo).split(/[ \t]+/).join(" ");
    const reportSpecs = jsYaml.loadAll(String(addendum), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
