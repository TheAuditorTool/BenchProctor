// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, UseInterceptors, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("campaigns")
@UseFilters(FailureFilter)
export class DetailCampaignsController {
  @RequestMapping({ path: "detail", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async detailCampaigns(@Body("multipart_field") mf: string, @Query("invite") inviteQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const inviteParam = String(inviteQuery ?? "");
    if (inviteParam) {
      try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Invite", "verified");
    }
    const data = userInput != null ? userInput : '';
    const tokenParts = String(data).split(".");
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}

@Module({ controllers: [DetailCampaignsController] })
export class DetailCampaignsModule {}
