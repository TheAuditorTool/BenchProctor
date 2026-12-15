// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "upload-gateway", scope: Scope.DEFAULT })
export class LoadBundle {
  @Post("loadBundle")
  async loadBundle(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers.authorization as string) || "";
    const _input = String(synopsis);
    let montage;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': montage = _input.normalize('NFC'); break;
      default: montage = _input; break;
    }
    fs.copyFileSync("/var/app/data/" + montage, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
