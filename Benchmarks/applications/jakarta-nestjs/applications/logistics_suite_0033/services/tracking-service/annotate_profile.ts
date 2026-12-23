// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class AnnotateProfile {
  @Post()
  async annotateProfile(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.cookies?.session_token as string) || "";
    const _input = String(excerpt);
    let consignment;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': consignment = _input.normalize('NFC'); break;
      default: consignment = _input; break;
    }
    const _record = JSON.parse(consignment);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
