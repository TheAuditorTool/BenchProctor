// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "bounce-handler", scope: Scope.DEFAULT })
export class SummarizeBatch {
  @Post("summarizeBatch")
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const bulletin = (await Promise.all(String(caption).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const summary = destinations.get(String(bulletin));
    if (summary === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(summary);
    return { created: true };
  }
}
