// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller({ path: "rollback-service", scope: Scope.DEFAULT })
export class VerifySnapshot {
  @Post("verifySnapshot")
  async verifySnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const note = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const summary: string = normalize(note);
    const reportSpecs = jsYaml.loadAll(String(summary), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
