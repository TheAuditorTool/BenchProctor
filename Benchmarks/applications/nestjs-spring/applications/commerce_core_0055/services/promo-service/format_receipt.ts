// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("promo-service")
export class FormatReceipt {
  @Post("formatReceipt")
  async formatReceipt(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body as string) || "";
    const backorder = Buffer.from(transcript, "utf-8").toString();
    if (!/^[a-zA-Z0-9_.%]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const voucher = backorder;
    childProcess.exec("echo " + voucher, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
