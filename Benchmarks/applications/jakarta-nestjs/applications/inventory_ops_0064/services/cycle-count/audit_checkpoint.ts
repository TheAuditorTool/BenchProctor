// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class AuditCheckpoint {
  @RequestMapping({ path: "cycle-count/auditCheckpoint", method: RequestMethod.POST })
  async auditCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const restock = Buffer.from(caption, "base64").toString();
    if (!/^(asc|desc|name|created)$/.test(String(restock))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + restock, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
