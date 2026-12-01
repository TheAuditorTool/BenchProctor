// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("thumbnail-service")
export class ExportSummary {
  @Post("exportSummary")
  async exportSummary(@Req() req: Request): Promise<unknown> {
    const subject = (req.body.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const rendition: string = normalize(subject);
    const montage = "/var/app/data/" + path.basename(rendition);
    const fileContent = fs.readFileSync(montage, "utf8");
    return fileContent;
  }
}
