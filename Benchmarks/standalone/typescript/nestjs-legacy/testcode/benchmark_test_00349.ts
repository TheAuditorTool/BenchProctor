// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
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
export class HoldDonationsController {
  @Post()
  async holdDonations(@Headers("accept") accept: string, @Query("sid") sidQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const sidParam = String(sidQuery ?? "");
    if (sidParam) {
      res.cookie("sid", sidParam, { secure: true, httpOnly: true, sameSite: "strict" });
    }
    const element = String(userInput);
    let data;
    switch (element.startsWith('{') ? 'json' : 'text') {
      case 'json': data = element.normalize('NFC'); break;
      default: data = element; break;
    }
    res.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    return { created: true };
  }
}

@Module({ controllers: [HoldDonationsController] })
export class HoldDonationsModule {}
