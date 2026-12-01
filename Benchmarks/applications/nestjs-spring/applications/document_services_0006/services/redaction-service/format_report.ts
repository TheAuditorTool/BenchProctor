// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("redaction-service")
export class FormatReport {
  @Post("formatReport")
  async formatReport(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.payload as string) || "";
    const formData = Object.freeze({ payload: memo });
    const addendum = formData.payload;
    JSON.parse(addendum);
    return { created: true };
  }
}
