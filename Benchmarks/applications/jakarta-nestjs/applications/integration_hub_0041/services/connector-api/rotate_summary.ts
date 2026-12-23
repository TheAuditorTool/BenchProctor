// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class RotateSummary {
  @Post()
  async rotateSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const _input = String(synopsis);
    let handshake;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': handshake = _input.normalize('NFC'); break;
      default: handshake = _input; break;
    }
    const note = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    await axios.post(String(note), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
