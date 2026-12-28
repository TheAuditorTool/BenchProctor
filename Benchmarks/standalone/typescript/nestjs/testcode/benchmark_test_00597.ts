// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "campaigns", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CloseCampaignsController {
  @Post("close")
  async closeCampaigns(@Req() req: Request, @Query("sid") sidQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const sidParam = String(sidQuery ?? "");
    if (sidParam) {
      res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    const block: string[] = [];
    block.push(String(userInput));
    const data = block.join("");
    res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}
