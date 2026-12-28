// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "signature-verifier", scope: Scope.DEFAULT })
export class ExportPartner {
  @Post("exportPartner")
  async exportPartner(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const [handshake] = String(heading).split(',');
    if (!["ls", "cat", "date", "whoami"].includes(handshake)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execSync("echo " + handshake);
    return { created: true };
  }
}
