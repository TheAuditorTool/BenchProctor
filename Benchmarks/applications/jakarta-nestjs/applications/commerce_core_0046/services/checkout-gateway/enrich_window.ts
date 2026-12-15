// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class EnrichWindow {
  @Post()
  async enrichWindow(@Req() req: Request): Promise<unknown> {
    const transcript = process.env.ORDERS_INPUT_0046 || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const voucher: string = normalize(transcript);
    if (!["ls", "cat", "date", "whoami"].includes(voucher)) { throw new ForbiddenException({error:'forbidden'}); }
    const backorder = voucher;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + backorder], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
