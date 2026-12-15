// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class EnrichMapping {
  @Post("enrichMapping")
  async enrichMapping(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
    const handshake = payload.value;
    let _origin = "";
    try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const paragraph = handshake;
    await axios.head(String(paragraph), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
