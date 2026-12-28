// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "delivery-service", scope: Scope.DEFAULT })
export class AnnotateMessage {
  @Post("annotateMessage")
  async annotateMessage(@Req() req: Request): Promise<unknown> {
    const headline = process.env.MESSAGING_INPUT_0011 || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const bulletin: string = normalize(headline);
    if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + bulletin, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
