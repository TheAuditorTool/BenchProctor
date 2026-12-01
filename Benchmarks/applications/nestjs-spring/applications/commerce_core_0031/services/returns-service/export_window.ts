// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("returns-service")
export class ExportWindow {
  @Post("exportWindow")
  async exportWindow(@Req() req: Request): Promise<unknown> {
    const remark = (req.query.id as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const voucher: string = normalize(remark);
    const backorder = voucher.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + backorder + "</div>";
  }
}
