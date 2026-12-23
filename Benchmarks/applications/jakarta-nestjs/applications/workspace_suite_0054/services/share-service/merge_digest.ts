// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class MergeDigest {
  @Post()
  async mergeDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    let wording;
    try { wording = JSON.parse(blurb).value || ""; }
    catch (e) { wording = String(blurb); }
    if (!/^(asc|desc|name|created)$/.test(String(wording))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + wording);
    return { created: true };
  }
}
