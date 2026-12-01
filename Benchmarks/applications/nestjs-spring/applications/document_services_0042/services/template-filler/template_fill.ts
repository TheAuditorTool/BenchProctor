// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("template-filler")
export class FillTemplate {
  @Post("fillTemplate")
  async fillTemplate(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.host as string) || "";
    const addendum = `${subtitle}`;
    await fetch("http://index-builder:8080/IndexDocument", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
    return { created: true };
  }
}
