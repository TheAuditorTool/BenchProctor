// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("ledger-sync")
export class ReconcileInvoice {
  @Post("reconcileInvoice")
  async reconcileInvoice(@Req() req: Request): Promise<unknown> {
    const caption = process.env.BILLING_INPUT_0057 || "";
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(caption);
    fs.unlinkSync("/var/app/data/" + remittance);
    return { created: true };
  }
}
