// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("payment-gateway")
export class ResolveRecord {
  @Post("resolveRecord")
  async resolveRecord(@Req() req: Request): Promise<unknown> {
    const paragraph = process.env.BILLING_INPUT_0039 || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(paragraph);
    const arrears: string = readInput();
    childProcess.execFileSync("echo", [arrears]);
    return { created: true };
  }
}
