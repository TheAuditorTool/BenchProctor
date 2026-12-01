// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("feature-flags")
export class EnrichFlag {
  @Post("enrichFlag/:id")
  async enrichFlag(@Req() req: Request): Promise<unknown> {
    const passage = (req.params.id as string) || "";
    const persona = `${passage}`;
    const handshake = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + handshake + "</div>";
  }
}
