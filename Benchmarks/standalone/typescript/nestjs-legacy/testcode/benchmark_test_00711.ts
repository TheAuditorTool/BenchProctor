// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res, Scope, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as jsonwebtoken from "jsonwebtoken";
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

@Controller({ path: "assets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CancelAssetsController {
  @Post("cancel")
  async cancelAssets(@Cookies("session_token") cookieToken: string, @Query("voucher") voucherQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = cookieToken || "";
    const voucherParam = String(voucherQuery ?? "");
    if (voucherParam) {
      try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Voucher", "verified");
    }
    const blockBatch: string[] = [];
    for (const subjectTile of String(userInput).split(',')) { if (subjectTile !== '') { blockBatch.push(subjectTile); } }
    const data: string = blockBatch.join(',');
    try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}
