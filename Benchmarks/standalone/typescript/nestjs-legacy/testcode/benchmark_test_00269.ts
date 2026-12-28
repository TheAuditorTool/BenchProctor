// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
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
export class UnlockVenuesController {
  @Post()
  async unlockVenues(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const userInput = cookieToken || "";
    const data = `${userInput}`;
    const excerpt = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!excerpt) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const columnLine = String(data);
    const tileBatch = columnLine.lastIndexOf(".");
    const entryRecord = tileBatch > 0 ? columnLine.slice(0, tileBatch) : "";
    const stripGroup = Buffer.from(crypto.createHmac("sha256", excerpt).update(entryRecord).digest("base64url"));
    const phraseItem = Buffer.from(columnLine.slice(tileBatch + 1));
    if (!entryRecord || stripGroup.length !== phraseItem.length || !crypto.timingSafeEqual(stripGroup, phraseItem)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(entryRecord);
    return { created: true };
  }
}

@Module({ controllers: [UnlockVenuesController] })
export class UnlockVenuesModule {}
