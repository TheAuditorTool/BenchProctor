// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("warehouse-sync")
export class VerifyHeader {
  @Post("verifyHeader/:id")
  async verifyHeader(@Req() req: Request): Promise<unknown> {
    const preface = (req.params.id as string) || "";
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(preface);
    childProcess.execSync("echo " + backorder);
    return { created: true };
  }
}
