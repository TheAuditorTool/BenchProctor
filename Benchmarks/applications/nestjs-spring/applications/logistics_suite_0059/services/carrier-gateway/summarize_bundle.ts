// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("carrier-gateway")
export class SummarizeBundle {
  @Post("summarizeBundle")
  async summarizeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const consignment: string = transform(phrase);
    if (!/^(asc|desc|name|created)$/.test(String(consignment))) { throw new BadRequestException({error:"invalid"}); }
    const parcel = consignment;
    childProcess.spawnSync("sh", { input: "ls -l " + parcel, encoding: "utf8" });
    return { created: true };
  }
}
