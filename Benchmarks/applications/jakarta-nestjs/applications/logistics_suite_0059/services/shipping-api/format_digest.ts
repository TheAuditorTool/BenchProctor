// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class FormatDigest {
  @Post()
  async formatDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = phrase;
    const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9_.%]+$/.test(consignment)) { throw new BadRequestException({error:"invalid"}); }
    const parcel = consignment;
    childProcess.exec("echo " + parcel, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
