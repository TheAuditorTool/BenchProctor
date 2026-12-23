// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UseInterceptors, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class BatchPledgesController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async batchPledges(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const slot: string[] = [];
    slot.push(String(userInput));
    const data = slot.join("");
    const phrasePage = path.basename(String(jsonwebtoken.decode(String(data), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/" + phrasePage + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}

@Module({ controllers: [BatchPledgesController] })
export class BatchPledgesModule {}
