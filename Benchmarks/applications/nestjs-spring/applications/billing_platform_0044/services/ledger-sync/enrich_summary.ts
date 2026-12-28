// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class EnrichSummary {
  @Post()
  async enrichSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(paragraph));
    const remittance = chunks.join("");
    const dunning = path.resolve("/var/app/data", remittance);
    if (!dunning.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", dunning);
    return { created: true };
  }
}
