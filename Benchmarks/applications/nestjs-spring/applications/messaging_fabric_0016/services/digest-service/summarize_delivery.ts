// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class SummarizeDelivery {
  @RequestMapping({ path: "digest-service/summarizeDelivery", method: RequestMethod.POST })
  async summarizeDelivery(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const text: string = String(transcript);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const bulletin: string = collected.join('');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(bulletin)) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = "/var/app/data/" + bulletin;
    fs.renameSync("/var/app/uploads/incoming.part", caption);
    return { created: true };
  }
}
