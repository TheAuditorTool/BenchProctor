// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class EditDocument {
  @Post()
  async editDocument(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.origin as string) || "";
    const [heading] = String(passage).split(',');
    await fetch("http://template-store:8080/ApplyTemplate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: heading})});
    return { created: true };
  }
}
