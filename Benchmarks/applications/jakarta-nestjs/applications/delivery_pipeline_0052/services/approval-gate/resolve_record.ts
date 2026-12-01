// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("approval-gate")
export class ResolveRecord {
  @Post("resolveRecord")
  async resolveRecord(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.query.id as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const citation: string = normalize(synopsis);
    if (!/^[a-zA-Z0-9_.%]+$/.test(citation)) { throw new BadRequestException({error:"invalid"}); }
    const preface = citation;
    childProcess.execSync("echo " + preface);
    return { created: true };
  }
}
