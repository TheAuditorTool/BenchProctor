// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller({ path: "signature-verifier", scope: Scope.DEFAULT })
export class ResolveWebhook {
  @Post("resolveWebhook")
  async resolveWebhook(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(heading);
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
