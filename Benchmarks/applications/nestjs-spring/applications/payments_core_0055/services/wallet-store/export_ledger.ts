// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("wallet-store")
export class ExportLedger {
  @Post("exportLedger")
  async exportLedger(@Req() req: Request): Promise<unknown> {
    const remark = (req.body as string) || "";
    const _raw = remark;
    const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
    const _record = JSON.parse(remittance);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
