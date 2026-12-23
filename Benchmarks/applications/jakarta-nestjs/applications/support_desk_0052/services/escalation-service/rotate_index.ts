// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("escalation-service")
export class RotateIndex {
  @Post("rotateIndex")
  async rotateIndex(@Req() req: Request): Promise<unknown> {
    const blurb = (req.query.id as string) || "";
    const _input = String(blurb);
    let inquiry;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': inquiry = _input.normalize('NFC'); break;
      default: inquiry = _input; break;
    }
    const fileContent = fs.readFileSync("/var/app/data/" + inquiry, "utf8");
    return fileContent;
  }
}
