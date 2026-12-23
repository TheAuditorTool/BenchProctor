// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class ValidateIndex {
  @Post()
  async validateIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(blurb);
    let wording;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': wording = _input.normalize('NFC'); break;
      default: wording = _input; break;
    }
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(wording)) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + wording, "data");
    return { created: true };
  }
}
