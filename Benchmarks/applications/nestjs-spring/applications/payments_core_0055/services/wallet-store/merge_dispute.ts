// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("wallet-store")
export class MergeDispute {
  @Post("mergeDispute")
  async mergeDispute(@Req() req: Request): Promise<unknown> {
    const remark = (req.body?.field as string) || "";
    const _raw = remark;
    const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
    http.get(remittance);
    return { created: true };
  }
}
