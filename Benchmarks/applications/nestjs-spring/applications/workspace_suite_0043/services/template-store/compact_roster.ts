// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class CompactRoster {
  @Post("compactRoster")
  async compactRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const note = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(note)]]);
    const footnote = fields.get("value") ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const phrase = destinations.get(String(footnote));
    if (phrase === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(phrase);
    return { created: true };
  }
}
