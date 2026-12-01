// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("mandate-registry")
export class BuildProfile {
  @Post("buildProfile")
  async buildProfile(@Req() req: Request): Promise<unknown> {
    const summary = (req.body.field as string) || "";
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(summary);
    fs.unlinkSync("/var/app/data/" + remittance);
    return { created: true };
  }
}
