// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class AnnotateSnapshot {
  @Post(":id")
  async annotateSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(subtitle);
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + persona, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
