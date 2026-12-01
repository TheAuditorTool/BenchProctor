// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("mandate-registry")
export class SummarizeReport {
  @Post("summarizeReport")
  async summarizeReport(@Req() req: Request): Promise<unknown> {
    const summary = (req.body.multipart_field as string) || "";
    const _carrier: { value: string } = { value: '' };
    _carrier.value = summary;
    const remittance: string = _carrier.value;
    http.get(remittance);
    return { created: true };
  }
}
