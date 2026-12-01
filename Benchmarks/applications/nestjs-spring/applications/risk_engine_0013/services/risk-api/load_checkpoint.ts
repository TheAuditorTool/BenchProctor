// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("risk-api")
export class LoadCheckpoint {
  @Post("loadCheckpoint")
  async loadCheckpoint(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    const _input = String(headline);
    let verdict;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': verdict = _input.normalize('NFC'); break;
      default: verdict = _input; break;
    }
    const fileContent = fs.readFileSync("/var/app/data/" + verdict, "utf8");
    return fileContent;
  }
}
