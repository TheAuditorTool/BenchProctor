// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller({ path: "payment-gateway", scope: Scope.DEFAULT })
export class VerifyBundle {
  @Post("verifyBundle")
  async verifyBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    let arrears;
    try { arrears = JSON.parse(paragraph).value || paragraph; }
    catch (e) { arrears = paragraph; }
    const reportSpecs = jsYaml.loadAll(String(arrears), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
