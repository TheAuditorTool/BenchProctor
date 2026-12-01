// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("macro-service")
export class ExportReceipt {
  @Post("exportReceipt")
  async exportReceipt(@Req() req: Request): Promise<unknown> {
    const citation = process.env.SUPPORT_INPUT_0044 || "";
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { parts.push(token); }
    const grievance: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    childProcess.exec("echo " + inquiry, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
