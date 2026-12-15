// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class SummarizeManifest {
  @Post("summarizeManifest")
  async summarizeManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(tagline)]]);
    const gauge = fields.get("value") ?? "";
    nodeSerialize.unserialize(gauge);
    return { created: true };
  }
}
