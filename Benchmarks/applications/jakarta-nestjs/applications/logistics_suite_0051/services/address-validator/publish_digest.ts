// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";

@Controller("address-validator")
export class PublishDigest {
  @Post("publishDigest")
  async publishDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const consignment = nodeUtil.format("%s", caption);
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(consignment);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const parcel = _rules.value;
    childProcess.spawnSync("sh", { input: "ls -l " + parcel, encoding: "utf8" });
    return { created: true };
  }
}
