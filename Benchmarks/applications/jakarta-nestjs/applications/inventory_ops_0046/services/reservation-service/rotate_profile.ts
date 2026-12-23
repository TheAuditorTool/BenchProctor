// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class RotateProfile {
  @Post()
  async rotateProfile(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body as string) || "";
    const formText = String(snippet);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const restock = formData.payload;
    const backorder = "/var/app/data/" + path.basename(restock);
    fs.copyFileSync(backorder, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
