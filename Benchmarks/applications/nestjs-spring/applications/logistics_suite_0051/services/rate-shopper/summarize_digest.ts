// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class SummarizeDigest {
  @Post()
  async summarizeDigest(@Req() req: Request): Promise<unknown> {
    const caption = process.env.SHIPPING_INPUT_0051 || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const consignment: string = normalize(caption);
    if (!/^(asc|desc|name|created)$/.test(String(consignment))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + consignment, encoding: "utf8" });
    return { created: true };
  }
}
