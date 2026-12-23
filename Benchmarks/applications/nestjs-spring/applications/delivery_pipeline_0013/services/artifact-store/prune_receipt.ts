// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "artifact-store", scope: Scope.DEFAULT })
export class PruneReceipt {
  @Post("pruneReceipt")
  async pruneReceipt(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.accept as string) || "";
    const fields = new Map([["value", String(caption)]]);
    const subject = fields.get("value") ?? "";
    const tagline = "/var/app/data/" + path.basename(subject);
    const fileContent = fs.readFileSync(tagline, "utf8");
    return fileContent;
  }
}
