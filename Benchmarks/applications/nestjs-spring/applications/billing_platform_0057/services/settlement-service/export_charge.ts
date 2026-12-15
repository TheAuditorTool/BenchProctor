// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "settlement-service", scope: Scope.DEFAULT })
export class ExportCharge {
  @Post("exportCharge")
  async exportCharge(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers["x-forwarded-host"] as string) || "";
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const remittance = tokens.join(' ');
    const _record = JSON.parse(remittance);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
