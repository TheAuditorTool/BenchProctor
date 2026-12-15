// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller("mfa-service")
export class AuditLedger {
  @RequestMapping({ path: "auditLedger", method: RequestMethod.POST })
  async auditLedger(@Req() req: Request): Promise<unknown> {
    const excerpt = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _input = String(excerpt);
    let persona;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': persona = _input.normalize('NFC'); break;
      default: persona = _input; break;
    }
    await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
