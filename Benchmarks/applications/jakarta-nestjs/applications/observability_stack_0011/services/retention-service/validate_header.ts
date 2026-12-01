// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("retention-service")
export class ValidateHeader {
  @Post("validateHeader")
  async validateHeader(@Req() req: Request): Promise<unknown> {
    const caption = process.env.TELEMETRY_INPUT_0011 || "";
    const transform = (v: string): string => v.trim();
    const gauge: string = transform(caption);
    JSON.parse(gauge);
    return { created: true };
  }
}
