// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class ReconcileSummary {
  @Post()
  async reconcileSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const _input = String(passage);
    let phrase;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': phrase = _input.normalize('NFC'); break;
      default: phrase = _input; break;
    }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + phrase);
    return { created: true };
  }
}
