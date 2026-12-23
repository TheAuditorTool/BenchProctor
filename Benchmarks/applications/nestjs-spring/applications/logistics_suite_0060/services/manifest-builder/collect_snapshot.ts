// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("manifest-builder")
export class CollectSnapshot {
  @Post("collectSnapshot")
  async collectSnapshot(@Req() req: Request): Promise<unknown> {
    const wording = (req.query.id as string) || "";
    const _input = String(wording);
    let parcel;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': parcel = _input.normalize('NFC'); break;
      default: parcel = _input; break;
    }
    fs.copyFileSync("/var/app/data/" + parcel, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
