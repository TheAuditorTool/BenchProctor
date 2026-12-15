// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class ResolveLedger {
  @Post("resolveLedger")
  async resolveLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(phrase));
    const addendum = chunks.join("");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const byline = destinations.get(String(addendum));
    if (byline === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(byline)).hostname, () => probe.close());
    return { created: true };
  }
}
