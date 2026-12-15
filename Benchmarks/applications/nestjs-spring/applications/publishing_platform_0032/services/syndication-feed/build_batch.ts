// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as joi from "joi";

@Controller()
export class BuildBatch {
  @RequestMapping({ path: "syndication-feed/buildBatch", method: RequestMethod.POST })
  async buildBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(subject));
    const byline = chunks.join("");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(byline));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(addendum)).hostname);
    return { created: true };
  }
}
