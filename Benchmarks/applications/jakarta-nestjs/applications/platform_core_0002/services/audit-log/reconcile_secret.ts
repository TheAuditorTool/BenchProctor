// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("audit-log")
export class ReconcileSecret {
  @RequestMapping({ path: "reconcileSecret", method: RequestMethod.POST })
  async reconcileSecret(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    (globalThis as any).currentInput = subject;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const persona: string = readCurrentInput();
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const handshake = destinations.get(String(persona));
    if (handshake === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(handshake), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
