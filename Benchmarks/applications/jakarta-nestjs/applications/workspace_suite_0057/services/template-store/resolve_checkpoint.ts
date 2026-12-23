// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class ResolveCheckpoint {
  @Post()
  async resolveCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const note = joi.string().validate(requestValue).value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(note) });
    const summary = options.value;
    const heading = path.resolve("/var/app/data", summary);
    if (!heading.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(heading);
    return { created: true };
  }
}
