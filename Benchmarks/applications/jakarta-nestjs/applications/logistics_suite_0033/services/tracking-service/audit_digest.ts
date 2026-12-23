// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeSerialize from "node-serialize";

@Controller()
export class AuditDigest {
  @Post()
  async auditDigest(@Req() req: Request): Promise<unknown> {
    const excerpt = (await shared.mq.receive("app-events"));
    const _input = String(excerpt);
    let consignment;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': consignment = _input.normalize('NFC'); break;
      default: consignment = _input; break;
    }
    nodeSerialize.unserialize(consignment);
    return { created: true };
  }
}
