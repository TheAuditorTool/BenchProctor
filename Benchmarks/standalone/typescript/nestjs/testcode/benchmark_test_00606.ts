// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("vouchers")
@UseFilters(FailureFilter)
export class FinalizeVouchersController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeVouchers(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeVouchers"])).rows[0]?.value ?? "");
    const snapshot: string[] = [];
    const convertLine = (cellRow: string): void => { snapshot.push(cellRow); };
    String(userInput).split("\n").forEach(convertLine);
    const data: string = snapshot.join("\n");
    const element = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const title = element.get(String(data));
    if (title === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(title)).hostname);
    return { created: true };
  }

  @RequestMapping({ path: "finalize/draft", method: RequestMethod.POST })
  async storeFinalizeVouchers(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeVouchers", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [FinalizeVouchersController] })
export class FinalizeVouchersModule {}
