// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("payment-gateway")
export class CompactInvoice {
  @Post("compactInvoice")
  async compactInvoice(@Req() req: Request): Promise<unknown> {
    const citation = (req.body.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const remittance: string = normalize(citation);
    childProcess.execFileSync("echo", [remittance]);
    return { created: true };
  }
}
