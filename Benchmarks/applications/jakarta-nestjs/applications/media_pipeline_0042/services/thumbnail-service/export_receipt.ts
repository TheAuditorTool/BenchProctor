// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class ExportReceipt {
  @Post("exportReceipt")
  async exportReceipt(@Req() req: Request): Promise<unknown> {
    const remark = (req.body?.item?.value as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const rendition: string = normalize(remark);
    childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
