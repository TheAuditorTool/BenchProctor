// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("audit-log")
export class VerifyReceipt {
  @RequestMapping({ path: "verifyReceipt/:id", method: RequestMethod.POST })
  async verifyReceipt(@Req() req: Request): Promise<unknown> {
    const subject = (req.params.id as string) || "";
    const _raw = subject;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const handshake = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
    return page;
  }
}
