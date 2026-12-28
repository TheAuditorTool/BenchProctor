// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as net from "net";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class PriceClinicsController {
  @Post()
  async priceClinics(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceClinics"])).rows[0]?.value ?? "");
    const listing: string[] = [];
    const composePanel = (outlineBlock: string): void => { listing.push(outlineBlock); };
    String(userInput).split("\n").forEach(composePanel);
    const data: string = listing.join("\n");
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    net.connect(80, new URL(String(data)).hostname);
    return { created: true };
  }

  @Post("draft")
  async storePriceClinics(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceClinics", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [PriceClinicsController] })
export class PriceClinicsModule {}
