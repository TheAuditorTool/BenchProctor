// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("index-builder")
export class IndexDocument {
  @Post("indexDocument/:id")
  async indexDocument(@Req() req: Request): Promise<unknown> {
    const heading = (req.params.id as string) || "";
    const _raw = heading;
    const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://template-filler:8080/FillTemplate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
    return { created: true };
  }
}
