// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";

@Controller()
export class ArchiveDigest {
  @Post()
  async archiveDigest(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body?.item?.value as string) || "";
    const summary = footnote != null ? footnote : '';
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(summary);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const excerpt = _rules.value;
    childProcess.exec("echo " + excerpt, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
