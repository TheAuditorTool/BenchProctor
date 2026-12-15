// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("consent-registry")
export class ValidateCheckpoint {
  @Post("validateCheckpoint")
  async validateCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const persona = Buffer.from(passage, "hex").toString();
    if (!["ls", "cat", "date", "whoami"].includes(persona)) { throw new ForbiddenException({error:'forbidden'}); }
    const excerpt = persona;
    childProcess.spawn("echo " + excerpt, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
