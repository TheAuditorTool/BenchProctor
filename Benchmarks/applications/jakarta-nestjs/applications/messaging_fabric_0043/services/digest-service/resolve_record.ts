// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("digest-service")
export class ResolveRecord {
  @Post("resolveRecord")
  async resolveRecord(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.authorization as string) || "";
    const _input = String(caption);
    let bulletin;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': bulletin = _input.normalize('NFC'); break;
      default: bulletin = _input; break;
    }
    const note = "/var/app/data/" + path.basename(bulletin);
    fs.writeFileSync(note, "data");
    return { created: true };
  }
}
