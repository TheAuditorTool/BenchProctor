// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller()
export class RotateThreshold {
  @RequestMapping({ path: "connector-api/rotateThreshold", method: RequestMethod.POST })
  async rotateThreshold(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _input = String(note);
    let handshake;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': handshake = _input.normalize('NFC'); break;
      default: handshake = _input; break;
    }
    let _origin = "";
    try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.post(String(handshake), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
