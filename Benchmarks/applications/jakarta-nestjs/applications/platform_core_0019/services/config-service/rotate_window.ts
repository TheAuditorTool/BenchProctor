// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("config-service")
export class RotateWindow {
  @Post("rotateWindow")
  async rotateWindow(@Req() req: Request): Promise<unknown> {
    const passage = (req.body as string) || "";
    const _input = String(passage);
    let persona;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': persona = _input.normalize('NFC'); break;
      default: persona = _input; break;
    }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(persona)) { throw new ForbiddenException({error:"forbidden"}); }
    const handshake = "/var/app/data/" + persona;
    const fileContent = fs.readFileSync(handshake, "utf8");
    return fileContent;
  }
}
